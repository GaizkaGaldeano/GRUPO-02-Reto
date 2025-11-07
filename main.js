document.addEventListener('DOMContentLoaded', () => {
  const year = new Date().getFullYear();
  document.getElementById('year')?.textContent = year;

  const toggles = document.querySelectorAll('.nav-toggle');
  toggles.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const nav = document.getElementById(targetId);
      if(!nav) return;
      const isOpen = nav.getAttribute('data-visible') === 'true';
      nav.setAttribute('data-visible', (!isOpen).toString());
      btn.setAttribute('aria-expanded', String(!isOpen));
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if(!href || href === '#') return;
      const el = document.querySelector(href);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  const reserveForm = document.getElementById('reserveForm');
  const reserveMsg = document.getElementById('reserveMsg');
  if(reserveForm){
    reserveForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const from = reserveForm.from.value.trim();
      const to = reserveForm.to.value.trim();
      if(!from || !to){
        reserveMsg.textContent = 'Por favor indica origen y destino.';
        reserveMsg.style.color = 'var(--muted)';
        return;
      }
      reserveMsg.textContent = `Buscando taxis desde "${from}" hasta "${to}"...`;
      setTimeout(() => {
        reserveMsg.textContent = `¡Listo! Se ha encontrado un taxi. Precio estimado: 8€ - 12€`;
        reserveMsg.style.color = 'var(--accent-2)';
      }, 900);
    });
  }
});
