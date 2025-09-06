/* v4 scripts: navbar behavior, reveals, slider, form validation, micro interactions */
document.addEventListener('DOMContentLoaded', function(){
  // Navbar: becomes solid when scrolling down con animación
  const header = document.querySelector('.site-header');
  const nav = document.querySelector('.nav');
  window.addEventListener('scroll', () => {
    if(window.scrollY > 20) {
      header.style.transition = "all 0.4s ease";
      header.style.backdropFilter = 'blur(8px)';
      header.style.background = 'linear-gradient(90deg, rgba(255,255,255,0.15), rgba(255,255,255,0.08))';
      header.style.boxShadow = '0 8px 28px rgba(3,20,18,0.06)';
    } else {
      header.style.background = 'transparent';
      header.style.boxShadow = 'none';
    }
  });

  // Mobile nav toggle con animación de aparición
  const navToggle = document.getElementById('nav-toggle');
  navToggle.addEventListener('click', () => {
    if(nav.style.display === 'flex'){
      nav.style.opacity = "0";
      setTimeout(()=> nav.style.display = 'none', 250);
    } else {
      nav.style.display = 'flex';
      nav.style.flexDirection = 'column';
      nav.style.gap = '12px';
      nav.style.background = 'linear-gradient(180deg, rgba(255,255,255,0.15), rgba(255,255,255,0.08))';
      nav.style.padding = '12px';
      nav.style.borderRadius = '12px';
      nav.style.position = 'absolute';
      nav.style.right = '20px';
      nav.style.top = '64px';
      nav.style.opacity = "0";
      setTimeout(()=> nav.style.opacity = "1", 20);
      nav.style.transition = "opacity 0.35s ease";
    }
  });

  // Scroll reveal para elementos con .fade-up (animación más suave)
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting) {
        entry.target.classList.add('in');
        entry.target.style.transition = "all 0.8s cubic-bezier(.2,.9,.3,1.2)";
        entry.target.style.transform = "scale(1.02)";
        setTimeout(()=> entry.target.style.transform = "scale(1)", 600);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // Simple testimonials slider con fade
  let current = 0;
  const slides = document.querySelectorAll('.slide');
  const prevBtn = document.querySelector('.slide-btn.prev');
  const nextBtn = document.querySelector('.slide-btn.next');

  function show(n){
    slides.forEach((s,i)=> {
      s.classList.toggle('active', i===n);
      s.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      if(i===n){
        s.style.opacity = "1";
        s.style.transform = "translateX(0)";
      } else {
        s.style.opacity = "0";
        s.style.transform = i<n ? "translateX(-30px)" : "translateX(30px)";
      }
    });
  }
  show(current);

  prevBtn.addEventListener('click', ()=>{
    current = (current-1+slides.length)%slides.length;
    show(current);
  });
  nextBtn.addEventListener('click', ()=>{
    current = (current+1)%slides.length;
    show(current);
  });

  // Auto-advance slider con animación
  setInterval(()=>{
    current = (current+1)%slides.length;
    show(current);
  }, 4500);

  // Contact form basic validation & fake submit con animación al mensaje
  const form = document.getElementById('contactForm');
  const formMsg = document.getElementById('formMsg');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
      formMsg.style.color = 'crimson';
      formMsg.textContent = 'Por favor completa todos los campos.';
      formMsg.style.opacity = "1";
      formMsg.style.transition = "opacity 0.4s ease";
      return;
    }
    // fake submit — show success message con efecto fade
    formMsg.style.color = 'green';
    formMsg.textContent = 'Mensaje enviado. ¡Gracias!';
    formMsg.style.opacity = "0";
    setTimeout(()=> formMsg.style.opacity = "1", 50);
    form.reset();
    setTimeout(()=> formMsg.textContent = '', 4000);
  });

  // micro parallax on device card con rebote
  const device = document.getElementById('deviceCard');
  if(device){
    device.addEventListener('mousemove', (ev)=>{
      const r = device.getBoundingClientRect();
      const px = (ev.clientX - r.left)/r.width;
      const py = (ev.clientY - r.top)/r.height;
      const rx = (py - 0.5) * 6;
      const ry = (px - 0.5) * -10;
      device.style.transition = "transform 0.1s ease-out";
      device.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px) scale(1.02)`;
    });
    device.addEventListener('mouseleave', ()=>{
      device.style.transition = "transform 0.5s cubic-bezier(.2,1.2,.3,1)";
      device.style.transform = 'translateY(-6px) scale(1)';
    });
  }
});
