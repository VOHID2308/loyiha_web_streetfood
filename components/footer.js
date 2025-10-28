class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #1D3557;
          color: #F1FAEE;
          padding: 3rem 2rem;
          text-align: center;
        }
        
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          text-align: left;
        }
        
        .footer-section h3 {
          font-size: 1.25rem;
          margin-bottom: 1rem;
          color: #E63946;
          font-weight: 700;
        }
        
        .footer-section p, .footer-section a {
          margin-bottom: 0.5rem;
          color: #A8DADC;
          display: block;
        }
        
        .footer-section a:hover {
          color: #F1FAEE;
        }
        
        .social-icons {
          display: flex;
          gap: 1rem;
          margin-top: 1rem;
        }
        
        .social-icons a {
          color: #F1FAEE;
          background: rgba(168, 218, 220, 0.2);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
        }
        
        .social-icons a:hover {
          background: #E63946;
          transform: translateY(-3px);
        }
        
        .copyright {
          margin-top: 3rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(168, 218, 220, 0.2);
          font-size: 0.9rem;
        }
      </style>
      <footer>
        <div class="footer-content">
          <div class="footer-section">
            <h3>Spicy Bites</h3>
            <p>Bringing authentic street food flavors to your neighborhood since 2015.</p>
            <div class="social-icons">
              <a href="#"><i data-feather="instagram"></i></a>
              <a href="#"><i data-feather="facebook"></i></a>
              <a href="#"><i data-feather="twitter"></i></a>
            </div>
          </div>
          
          <div class="footer-section">
            <h3>Quick Links</h3>
            <a href="/">Home</a>
            <a href="/menu.html">Menu</a>
            <a href="/about.html">About Us</a>
            <a href="#location">Location</a>
          </div>
          
          <div class="footer-section">
            <h3>Contact</h3>
            <p><i data-feather="map-pin"></i> 123 Street Food Lane</p>
            <p><i data-feather="phone"></i> (555) 123-4567</p>
            <p><i data-feather="mail"></i> hello@spicybites.com</p>
            <p><i data-feather="clock"></i> Open Daily 11am-10pm</p>
          </div>
        </div>
        
        <div class="copyright">
          &copy; ${new Date().getFullYear()} Spicy Bites Street Eats. All rights reserved.
        </div>
      </footer>
    `;
  }
}

customElements.define('custom-footer', CustomFooter);