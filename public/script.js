async function loadHome() {
  const res = await fetch('/data/adbHome');
  const data = await res.json();

  document.getElementById('home-name').textContent = data.home.name;

  const container = document.getElementById('rooms-container');
  container.innerHTML = '';

  data.home.rooms.forEach(room => {
    const roomDiv = document.createElement('div');
    roomDiv.className = 'room-card';
    roomDiv.innerHTML = `<h2 class="room-name">${room.name}</h2>`;

    room.appliances.forEach(appl => {
      const applianceDiv = document.createElement('div');
      applianceDiv.className = `appliance ${appl.state ? 'on' : ''}`;
      applianceDiv.innerHTML = `
        <span>${appl.name} (${appl.type})</span>
        <button class="toggle-btn ${appl.state ? 'off' : ''}">
          ${appl.state ? 'Turn Off' : 'Turn On'}
        </button>
      `;

      const btn = applianceDiv.querySelector('button');
      btn.onclick = async () => {
        const res = await fetch('/adbHome/toggle', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ roomId: room.id, applianceId: appl.id })
        });
        const result = await res.json();
        if (result.success) loadHome(); // reload UI
      };

      roomDiv.appendChild(applianceDiv);
    });

    container.appendChild(roomDiv);
  });
}

loadHome();
