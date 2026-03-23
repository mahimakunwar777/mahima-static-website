/**
 * components.js
 * Injects Modular Components (Navbar, Footer) across all pages.
 */

class AppHeader extends HTMLElement {
  connectedCallback() {
    // Determine the current page for active states
    const currentPath = window.location.pathname;
    const isPageActive = (page) => {
      if (currentPath.endsWith(page)) return 'active';
      if (currentPath.endsWith('/') && page === 'index.html') return 'active';
      return '';
    };

    this.innerHTML = `
      <header class="navbar">
        <div class="container nav-content">
          <a href="index.html" class="logo">Mahima<span class="text-primary">.</span></a>
          
          <button class="menu-toggle" aria-label="Toggle Navigation">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
          
          <nav id="mobile-menu">
            <ul class="nav-links">
              <li><a href="index.html" class="${isPageActive('index.html')}">Home</a></li>
              <li><a href="about.html" class="${isPageActive('about.html')}">About</a></li>
              <li><a href="projects.html" class="${isPageActive('projects.html')}">Projects</a></li>
              <li><a href="contact.html" class="${isPageActive('contact.html')}">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>
    `;

    // Mobile menu toggle logic
    const menuToggle = this.querySelector('.menu-toggle');
    const navMenu = this.querySelector('#mobile-menu');
    
    if (menuToggle && navMenu) {
      menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const isExpanded = navMenu.classList.contains('active');
        menuToggle.setAttribute('aria-expanded', isExpanded);
        
        // Change icon based on state
        if (isExpanded) {
          menuToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
        } else {
          menuToggle.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
        }
      });
    }
  }
}

class AppFooter extends HTMLElement {
  connectedCallback() {
    const year = new Date().getFullYear();
    
    this.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-content">
            <div class="footer-brand">
              <h4>Mahima<span class="text-primary">.</span></h4>
              <p style="max-width: 300px; margin-top: 1rem;">
                IT Student specializing in System Administration, Server Management, and Linux operations.
              </p>
              <div class="footer-socials">
                <a href="#" class="social-link" aria-label="GitHub">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                </a>
                <a href="#" class="social-link" aria-label="LinkedIn">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </a>
                <a href="#" class="social-link" aria-label="Email">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                </a>
              </div>
            </div>
            
            <div class="footer-nav flex-column">
              <h4 style="margin-bottom: 1rem;">Navigation</h4>
              <ul>
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="projects.html">Projects</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            
            <div class="footer-nav flex-column">
              <h4 style="margin-bottom: 1rem;">Services</h4>
              <ul>
                <li><a href="about.html#skills">System Administration</a></li>
                <li><a href="about.html#skills">Server Management</a></li>
                <li><a href="about.html#skills">Linux Solutions</a></li>
                <li><a href="about.html#skills">Office Automation</a></li>
              </ul>
            </div>
          </div>
          
          <div class="footer-bottom">
            <p>&copy; ${year} Mahima Kunwar. All Rights Reserved. | Hosted on Cloudflare Pages</p>
          </div>
        </div>
      </footer>
    `;
  }
}

// Register the custom elements to be used throughout the static HTML files
customElements.define('app-header', AppHeader);
customElements.define('app-footer', AppFooter);
