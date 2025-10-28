class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        nav {
          background-color: rgba(29, 53, 87, 0.9);
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: fixed;
          width: 100%;
          z-index: 1000;
          backdrop-filter: blur(10px);
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
          transition: all 0.3s ease;
        }
        
        nav.scrolled {
          padding: 0.5rem 2rem;
          background-color: rgba(29, 53, 87, 1);
        }
        
        .logo {
          color: #F1FAEE;
          font-weight: bold;
          font-size: 1.5rem;
          font-family: 'Oswald', sans-serif;
          letter-spacing: 0.1em;
          display: flex;
          align-items: center;
        }
        
        .logo-icon {
          color: #E63946;
          margin-right: 0.5rem;
        }
        
        ul {
          display: flex;
          gap: 2rem;
          list-style: none;
          margin: 0;
          padding: 0;
        }
        
        a {
          color: #F1FAEE;
          text-decoration: none;
          font-weight: 600;
          position: relative;
          padding: 0.5rem 0;
          transition: all 0.3s ease;
        }
        
        a:after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 0;
          background-color: #E63946;
          transition: width 0.3s ease;
        }
        
        a:hover:after {
          width: 100%;
        }
        
        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: #F1FAEE;
          font-size: 1.5rem;
          cursor: pointer;
        }
        
        @media (max-width: 768px) {
          ul {
            position: fixed;
            top: 70px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 70px);
            background-color: rgba(29, 53, 87, 0.98);
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: left 0.3s ease;
            gap: 2rem;
          }
          
          ul.active {
            left: 0;
          }
          
          .mobile-menu-btn {
            display: block;
          }
        }
      </style>
      <nav id="navbar">
        <a href="/" class="logo">
          <i data-feather="coffee" class="logo-icon"></i>
          SPICY BITES
        </a>
        <button class="mobile-menu-btn">
          <i data-feather="menu"></i>
        </button>
        <ul id="menu">
          <li><a href="/">Home</a></li>
          <li><a href="/menu.html">Menu</a></li>
          <li><a href="/about.html">About</a></li>
          <li><a href="#location">Location</a></li>
        </ul>
      </nav>
    `;
    
    // Mobile menu toggle
    const mobileBtn = this.shadowRoot.querySelector('.mobile-menu-btn');
    const menu = this.shadowRoot.querySelector('#menu');
    
    mobileBtn.addEventListener('click', () => {
      menu.classList.toggle('active');
      const icon = mobileBtn.querySelector('i');
      if (menu.classList.contains('active')) {
        icon.setAttribute('data-feather', 'x');
      } else {
        icon.setAttribute('data-feather', 'menu');
      }
      feather.replace();
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
      const nav = this.shadowRoot.querySelector('#navbar');
      if (window.scrollY > 50) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);