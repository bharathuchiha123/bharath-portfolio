document.addEventListener('DOMContentLoaded', async () => {
  // Render Internship Certificates
  const internshipContainer = document.getElementById('internship-certs-container');
  if (internshipContainer) {
    internshipContainer.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-muted);">Loading internships from database...</div>';
    
    // Ensure fetchData from supabase-config.js is available
    if (typeof fetchData === 'function') {
      const internshipCertificates = await fetchData('internships');
      
      if (internshipCertificates.length > 0) {
        let html = '<div class="grid-container">';
        internshipCertificates.forEach(cert => {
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
        internshipContainer.innerHTML = html;
      } else {
        internshipContainer.innerHTML = `
          <div class="empty-state glass">
            <div class="empty-icon">🏢</div>
            <h3>No internships found.</h3>
          </div>
        `;
      }
    } else {
      internshipContainer.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-muted);">Error: Database connection script missing.</div>';
    }
  }
});
