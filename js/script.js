
document.addEventListener('DOMContentLoaded', async () => {
  // Push Drawer Toggles
  const headerMenuToggle = document.getElementById('header-menu-toggle');
  const sidebarCloseBtn = document.getElementById('sidebar-close-btn');
  const contentOverlay = document.getElementById('content-overlay');
  const navItems = document.querySelectorAll('.nav-item');

  const openDrawer = () => {
    document.body.classList.add('drawer-open');
  };

  const closeDrawer = () => {
    document.body.classList.remove('drawer-open');
  };

  if (headerMenuToggle) {
    headerMenuToggle.addEventListener('click', openDrawer);
  }

  if (sidebarCloseBtn) {
    sidebarCloseBtn.addEventListener('click', closeDrawer);
  }

  if (contentOverlay) {
    contentOverlay.addEventListener('click', closeDrawer);
  }

  if (navItems.length > 0) {
    navItems.forEach(item => {
      item.addEventListener('click', closeDrawer);
    });
  }

  // Inject Background Animation (Large glowing shapes)
  const bgAnimation = document.createElement('div');
  bgAnimation.className = 'bg-animation';
  bgAnimation.innerHTML = `
    <div class="shape shape-1"></div>
    <div class="shape shape-2"></div>
    <div class="shape shape-3"></div>
    <div class="shape shape-4"></div>
  `;
  document.body.prepend(bgAnimation);

  // Inject Tiny Flying Particles
  const particleContainer = document.createElement('div');
  particleContainer.className = 'particle-container';
  for(let i=0; i<40; i++) {
    let p = document.createElement('div');
    p.className = 'particle';
    let size = Math.random() * 4 + 2; // 2px to 6px
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.top = Math.random() * 100 + 'vh';
    p.style.animationDuration = (Math.random() * 15 + 10) + 's';
    p.style.animationDelay = '-' + (Math.random() * 15) + 's';
    p.style.setProperty('--tx', (Math.random() * 100 - 50) + 'vw');
    p.style.setProperty('--ty', (Math.random() * 100 - 50) + 'vh');
    particleContainer.appendChild(p);
  }
  document.body.prepend(particleContainer);

  // Active Link State
  const currentPath = window.location.pathname.split('/').pop();
  const links = document.querySelectorAll('.nav-links a');
  
  links.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === currentPath || (currentPath === '' && linkPath === 'index.html')) {
      link.classList.add('active');
    }
  });

  // Render Skills
  const skillsContainer = document.getElementById('skills-container');
  if (skillsContainer) {
    if (skills.length === 0) {
      skillsContainer.innerHTML = `
        <div class="empty-state glass">
          <div class="empty-icon">🛠️</div>
          <h3>Skills will be added soon.</h3>
        </div>
      `;
    } else {
      let html = '<div class="grid-container">';
      skills.forEach(skill => {
        html += `
          <div class="card glass">
            <h4>${skill.name}</h4>
          </div>
        `;
      });
      html += '</div>';
      skillsContainer.innerHTML = html;
    }
  }

  // Render Projects
  const projectsContainer = document.getElementById('projects-container');
  if (projectsContainer) {
    projectsContainer.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-muted);">Loading projects from database...</div>';
    const projects = await fetchData('projects');
    if (projects.length === 0) {
      projectsContainer.innerHTML = `
        <div class="empty-state glass">
          <div class="empty-icon">🚀</div>
          <h3>No projects found.</h3>
          <p style="font-size: 0.9rem; color: var(--text-muted); margin-top: 1rem;">Please add projects via Supabase dashboard.</p>
        </div>
      `;
    } else {
      let html = '<div class="grid-container">';
      projects.forEach(project => {
        html += `
          <div class="card glass">
            ${project.image ? `<img src="${project.image}" alt="${project.name}" style="width:100%; border-radius:8px; margin-bottom:1rem;">` : ''}
            <h3>${project.name}</h3>
            <p style="color:var(--text-muted); margin-bottom:1rem;">${project.description || ''}</p>
            ${project.technologies ? `<p><strong>Tech:</strong> ${project.technologies}</p>` : ''}
            <div style="margin-top:1rem; display:flex; gap:1rem;">
              ${project.github ? `<a href="${project.github}" target="_blank" class="btn btn-outline" style="padding:0.5rem 1rem;">GitHub</a>` : ''}
              ${project.demo ? `<a href="${project.demo}" target="_blank" class="btn btn-primary" style="padding:0.5rem 1rem;">Live Demo</a>` : ''}
            </div>
          </div>
        `;
      });
      html += '</div>';
      projectsContainer.innerHTML = html;
    }
  }


  // Count-up Animation for Education Page
  const statValues = document.querySelectorAll('.stat-value');
  if (statValues.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const endValue = parseFloat(target.getAttribute('data-value'));
          const suffix = target.getAttribute('data-suffix') || '';
          const isFloat = endValue % 1 !== 0;
          
          let startValue = 0;
          const duration = 2000;
          const startTime = performance.now();
          
          const updateCounter = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Easing out function
            const easeOutProgress = 1 - Math.pow(1 - progress, 3);
            
            let currentValue = (easeOutProgress * endValue);
            
            if (isFloat) {
              target.innerText = currentValue.toFixed(1) + suffix;
            } else {
              target.innerText = Math.floor(currentValue) + suffix;
            }
            
            if (progress < 1) {
              requestAnimationFrame(updateCounter);
            } else {
              if (isFloat) target.innerText = endValue.toFixed(1) + suffix;
              else target.innerText = endValue + suffix;
            }
          };
          
          requestAnimationFrame(updateCounter);
          observer.unobserve(target);
        }
      });
    }, { threshold: 0.5 });
    
    statValues.forEach(value => {
      observer.observe(value);
    });
  }
});
