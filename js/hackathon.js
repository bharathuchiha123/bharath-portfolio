document.addEventListener('DOMContentLoaded', async () => {
  // Render Hackathon Certificates
  const hackathonContainer = document.getElementById('hackathon-certs-container');
  if (hackathonContainer) {
    hackathonContainer.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-muted);">Loading hackathons from database...</div>';
    
    // Ensure fetchData from supabase-config.js is available
    if (typeof fetchData === 'function') {
      const hackathonCertificates = await fetchData('hackathons');
      
      if (hackathonCertificates.length > 0) {
        let html = '<div class="grid-container">';
        hackathonCertificates.forEach(cert => {
          html += `
            <div class="card glass">
              ${cert.image ? `<img src="${cert.image}" alt="${cert.name}" style="width:100%; border-radius:8px; margin-bottom:1rem;">` : ''}
              <h3>${cert.name}</h3>
              <p style="color:var(--text-muted);">${cert.issuer || ''}</p>
              ${cert.date ? `<p style="font-size:0.9rem; color:var(--accent-color);">${cert.date}</p>` : ''}
              ${cert.link ? `<div style="margin-top:1rem;"><a href="${cert.link}" target="_blank" class="btn btn-outline" style="padding:0.5rem 1rem;">View Credential</a></div>` : ''}
            </div>
          `;
        });
        html += '</div>';
        hackathonContainer.innerHTML = html;
      } else {
        hackathonContainer.innerHTML = `
          <div class="empty-state glass">
            <div class="empty-icon">🏆</div>
            <h3>No hackathons found.</h3>
          </div>
        `;
      }
    } else {
       hackathonContainer.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-muted);">Error: Database connection script missing.</div>';
    }
  }
});
