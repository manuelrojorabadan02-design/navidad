// Fetch regalos y renderizar tabla
async function loadRegalos() {
  try {
    const res = await fetch('/api/regalos');
    const data = await res.json();
    renderTable(data);
  } catch (err) {
    console.error(err);
    document.getElementById('table-container').innerHTML = '<p>Error al cargar regalos.</p>';
  }
}

function renderTable(rows) {
  if (!rows || rows.length === 0) {
    document.getElementById('table-container').innerHTML = '<p>No hay datos.</p>';
    return;
  }
  const table = document.createElement('table');
  table.innerHTML = `
    <thead>
      <tr>
        <th>ID</th>
        <th>Nombre</th>
        <th>Descripción</th>
        <th>Precio</th>
        <th>Destinatario</th>
        <th>Fecha entrega</th>
      </tr>
    </thead>
    <tbody>
    ${rows.map(r => `
      <tr>
        <td>${r.id}</td>
        <td>${escapeHtml(r.nombre)}</td>
        <td>${escapeHtml(r.descripcion)}</td>
        <td class="price">€${Number(r.precio).toFixed(2)}</td>
        <td>${escapeHtml(r.destinatario)}</td>
        <td class="date">${(r.fecha_entrega||'').slice(0,10)}</td>
      </tr>
    `).join('')}
    </tbody>
  `;
  document.getElementById('table-container').innerHTML = '';
  document.getElementById('table-container').appendChild(table);
}

function escapeHtml(s) {
  if (!s) return '';
  return s.replace(/[&<>'"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":"&#39;",'"':'&quot;'}[c]));
}

// Nieve simple en canvas
(function snow(){
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas.getContext('2d');
  let w, h, flakes = [];

  function resize(){ w=canvas.width=innerWidth; h=canvas.height=innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  function createFlakes() {
    flakes = [];
    for(let i=0;i<150;i++){
      flakes.push({x: Math.random()*w, y: Math.random()*h, r: 1+Math.random()*3, d: Math.random()*2});
    }
  }
  createFlakes();

  function update() {
    ctx.clearRect(0,0,w,h);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for(let i=0;i<flakes.length;i++){
      const f = flakes[i];
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI*2);
      ctx.fill();
      f.y += Math.pow(f.d,1.5) + 0.5;
      f.x += Math.sin(f.y/30) * 0.5;
      if (f.y > h) {
        f.y = -10;
        f.x = Math.random()*w;
      }
    }
    requestAnimationFrame(update);
  }
  update();

  // twinkling lights via simple CSS-like flicker on .lights pseudo (already background)
})();

window.addEventListener('DOMContentLoaded', loadRegalos);
