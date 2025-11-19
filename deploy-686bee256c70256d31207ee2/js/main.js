document.addEventListener('DOMContentLoaded', function() {
  // Scroll behavior for header
  const header = document.getElementById('header');
  
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100) {
      header.style.background = 'rgba(16, 16, 16, 1)';
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    } else {
      header.style.background = 'rgba(16, 16, 16, 0.9)';
      header.style.boxShadow = 'none';
    }
  });

  // Smooth scrolling for navigation links
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Close mobile menu if open
        if (document.getElementById('navMenu').classList.contains('active')) {
          document.getElementById('navMenu').classList.remove('active');
        }
        
        window.scrollTo({
          top: targetElement.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    });
  });

  // Show more experience
  const showMoreButton = document.getElementById('showMoreExp');
  
  if (showMoreButton) {
    showMoreButton.addEventListener('click', function() {
      // Create additional experience items
      const timeline = document.querySelector('.timeline');
      
      const experienceItems = [
        {
          title: 'DOCENTE DE METODOLOGÍA DE INVESTIGACIÓN',
          company: 'CEFOTES – UNIPOL | Feb 2013 – Nov 2015',
          points: [
            'Capacitación a 120+ sargentos policiales en técnicas de investigación científica para proyectos monográficos.',
            'Diseño de un programa educativo adaptado a casos reales del sistema penal boliviano, mejorando la calidad de las tesis en un 40%.',
            'Reconocido como "Mejor Docente" por alumnos en 2015.'
          ]
        },
        {
          title: 'ASESOR JURÍDICO FORESTAL',
          company: 'YAGUA SAMU (Empresa Maderera Indígena) | Nov 2012 – Mar 2013',
          points: [
            'Redacción de 25+ contratos forestales y laborales, alineados con la Ley 1700 y normativas ambientales.',
            'Implementación de 3 proyectos productivos, aumentando los ingresos comunitarios en 20%.',
            'Elaboración del Estatuto Autonómico de YAGUA SAMU, garantizando derechos indígenas y cumplimiento legal.'
          ]
        },
        {
          title: 'ABOGADO DE APOYO ADMINISTRATIVO',
          company: 'Alcaldía de Quillacollo | Mar 2023 – Dic 2023',
          points: [
            'Gestión exitosa de 50+ procesos administrativos y penales para la municipalidad.',
            'Defensa legal en casos civiles y laborales, reduciendo multas institucionales en un 35%.',
            'Coordinación con el Ministerio Público para resolver conflictos de propiedad y derechos reales.'
          ]
        }
      ];
      
      experienceItems.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        
        let pointsHTML = '';
        item.points.forEach(point => {
          pointsHTML += `<li>${point}</li>`;
        });
        
        timelineItem.innerHTML = `
          <div class="timeline-content">
            <h3>${item.title}</h3>
            <h4>${item.company}</h4>
            <ul>
              ${pointsHTML}
            </ul>
          </div>
        `;
        
        timeline.appendChild(timelineItem);
      });
      
      // Hide the button after showing more
      this.style.display = 'none';
    });
  }

  // Contact form submission
  const contactForm = document.getElementById('contactForm');
  
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const subject = document.getElementById('subject').value;
      const message = document.getElementById('message').value;
      
      // Simple validation
      if (!name || !email || !subject || !message) {
        alert('Por favor complete todos los campos requeridos.');
        return;
      }
      
      // In a real application, you would send this data to a server
      // For this demo, we'll just show a success message
      alert(`Gracias ${name} por su mensaje. Le responderemos a la brevedad posible.`);
      
      // Reset form
      contactForm.reset();
    });
  }
});