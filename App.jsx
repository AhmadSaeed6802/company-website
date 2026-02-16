import React, { useState, useEffect } from 'react';

// ===== MAIN APP COMPONENT =====
export default function CompanyWebsite() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('sending');
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      
      if (response.ok) {
        setFormStatus('success');
        setFormData({ name: '', email: '', message: '' });
        setTimeout(() => setFormStatus(''), 3000);
      } else {
        setFormStatus('error');
      }
    } catch (error) {
      setFormStatus('error');
    }
  };

  return (
    <div className="website-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Outfit:wght@300;400;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        :root {
          --primary: #0A2540;
          --accent: #F97316;
          --light: #F8FAFC;
          --text: #1E293B;
          --text-muted: #64748B;
          --border: #E2E8F0;
        }
        
        body {
          font-family: 'Outfit', sans-serif;
          color: var(--text);
          background: var(--light);
          overflow-x: hidden;
        }
        
        .website-container {
          position: relative;
        }
        
        /* ===== NAVIGATION ===== */
        nav {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 5%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: all 0.3s ease;
          background: ${isScrolled ? 'rgba(255, 255, 255, 0.95)' : 'transparent'};
          backdrop-filter: ${isScrolled ? 'blur(20px)' : 'none'};
          box-shadow: ${isScrolled ? '0 4px 20px rgba(0, 0, 0, 0.05)' : 'none'};
        }
        
        .logo {
          font-family: 'Playfair Display', serif;
          font-size: 1.8rem;
          font-weight: 900;
          color: var(--primary);
          letter-spacing: -0.5px;
        }
        
        .nav-links {
          display: flex;
          gap: 2.5rem;
          list-style: none;
        }
        
        .nav-links a {
          text-decoration: none;
          color: var(--text);
          font-weight: 600;
          font-size: 0.95rem;
          position: relative;
          transition: color 0.3s ease;
        }
        
        .nav-links a:hover {
          color: var(--accent);
        }
        
        .nav-links a::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: var(--accent);
          transition: width 0.3s ease;
        }
        
        .nav-links a:hover::after {
          width: 100%;
        }
        
        /* ===== HERO SECTION ===== */
        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8rem 5% 4rem;
          background: linear-gradient(135deg, #0A2540 0%, #1E3A5F 100%);
          position: relative;
          overflow: hidden;
        }
        
        .hero::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 80%;
          height: 150%;
          background: radial-gradient(circle, rgba(249, 115, 22, 0.15) 0%, transparent 70%);
          animation: float 20s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-50px, 50px) rotate(5deg); }
        }
        
        .hero-content {
          max-width: 1200px;
          text-align: center;
          position: relative;
          z-index: 2;
          animation: fadeInUp 1s ease-out;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .hero h1 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(3rem, 8vw, 5.5rem);
          font-weight: 900;
          color: white;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          letter-spacing: -2px;
        }
        
        .hero-highlight {
          color: var(--accent);
          position: relative;
          display: inline-block;
        }
        
        .hero-subtitle {
          font-size: clamp(1.1rem, 2vw, 1.4rem);
          color: rgba(255, 255, 255, 0.85);
          max-width: 700px;
          margin: 0 auto 3rem;
          line-height: 1.7;
          font-weight: 300;
        }
        
        .cta-buttons {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
        }
        
        .btn {
          padding: 1rem 2.5rem;
          border-radius: 50px;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
          text-decoration: none;
          display: inline-block;
        }
        
        .btn-primary {
          background: var(--accent);
          color: white;
          box-shadow: 0 10px 30px rgba(249, 115, 22, 0.3);
        }
        
        .btn-primary:hover {
          background: #EA580C;
          transform: translateY(-2px);
          box-shadow: 0 15px 40px rgba(249, 115, 22, 0.4);
        }
        
        .btn-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }
        
        .btn-secondary:hover {
          background: white;
          color: var(--primary);
        }
        
        /* ===== ABOUT SECTION ===== */
        .about {
          padding: 8rem 5%;
          background: white;
          position: relative;
        }
        
        .section-header {
          text-align: center;
          max-width: 800px;
          margin: 0 auto 5rem;
        }
        
        .section-label {
          display: inline-block;
          padding: 0.5rem 1.5rem;
          background: rgba(249, 115, 22, 0.1);
          color: var(--accent);
          border-radius: 50px;
          font-weight: 600;
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1.5rem;
        }
        
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 900;
          color: var(--primary);
          margin-bottom: 1.5rem;
          letter-spacing: -1px;
        }
        
        .section-description {
          font-size: 1.2rem;
          color: var(--text-muted);
          line-height: 1.8;
        }
        
        .about-content {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 3rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        
        .about-card {
          padding: 3rem;
          background: linear-gradient(135deg, #F8FAFC 0%, #EFF6FF 100%);
          border-radius: 20px;
          border: 1px solid var(--border);
          transition: all 0.3s ease;
        }
        
        .about-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.1);
        }
        
        .about-icon {
          width: 70px;
          height: 70px;
          background: var(--accent);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin-bottom: 1.5rem;
          box-shadow: 0 10px 30px rgba(249, 115, 22, 0.2);
        }
        
        .about-card h3 {
          font-size: 1.5rem;
          color: var(--primary);
          margin-bottom: 1rem;
          font-weight: 700;
        }
        
        .about-card p {
          color: var(--text-muted);
          line-height: 1.7;
        }
        
        /* ===== PRODUCTS SECTION ===== */
        .products {
          padding: 8rem 5%;
          background: var(--light);
        }
        
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2.5rem;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        .product-card {
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .product-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
        }
        
        .product-image {
          width: 100%;
          height: 280px;
          background: linear-gradient(135deg, #667EEA 0%, #764BA2 100%);
          position: relative;
          overflow: hidden;
        }
        
        .product-image::before {
          content: '🎨';
          font-size: 5rem;
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
        }
        
        .product-info {
          padding: 2rem;
        }
        
        .product-category {
          color: var(--accent);
          font-weight: 600;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.5rem;
        }
        
        .product-info h3 {
          font-size: 1.5rem;
          color: var(--primary);
          margin-bottom: 1rem;
          font-weight: 700;
        }
        
        .product-info p {
          color: var(--text-muted);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        
        .product-features {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .feature-tag {
          padding: 0.4rem 1rem;
          background: rgba(249, 115, 22, 0.1);
          color: var(--accent);
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 600;
        }
        
        /* ===== CONTACT SECTION ===== */
        .contact {
          padding: 8rem 5%;
          background: white;
        }
        
        .contact-container {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }
        
        .contact-info h2 {
          font-family: 'Playfair Display', serif;
          font-size: clamp(2.5rem, 4vw, 3.5rem);
          color: var(--primary);
          margin-bottom: 1.5rem;
          font-weight: 900;
        }
        
        .contact-info p {
          font-size: 1.1rem;
          color: var(--text-muted);
          line-height: 1.8;
          margin-bottom: 2rem;
        }
        
        .contact-details {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .contact-icon {
          width: 50px;
          height: 50px;
          background: rgba(249, 115, 22, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent);
          font-size: 1.3rem;
        }
        
        .contact-text {
          color: var(--text);
          font-weight: 600;
        }
        
        .contact-form {
          background: linear-gradient(135deg, #0A2540 0%, #1E3A5F 100%);
          padding: 3rem;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
        }
        
        .form-group {
          margin-bottom: 1.5rem;
        }
        
        .form-group label {
          display: block;
          color: white;
          font-weight: 600;
          margin-bottom: 0.5rem;
          font-size: 0.95rem;
        }
        
        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1rem;
          border: 2px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.05);
          color: white;
          font-family: 'Outfit', sans-serif;
          font-size: 1rem;
          transition: all 0.3s ease;
        }
        
        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: var(--accent);
          background: rgba(255, 255, 255, 0.1);
        }
        
        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
        
        .form-group textarea {
          min-height: 150px;
          resize: vertical;
        }
        
        .form-status {
          padding: 1rem;
          border-radius: 12px;
          margin-bottom: 1rem;
          text-align: center;
          font-weight: 600;
        }
        
        .form-status.success {
          background: rgba(34, 197, 94, 0.2);
          color: #22C55E;
          border: 1px solid #22C55E;
        }
        
        .form-status.error {
          background: rgba(239, 68, 68, 0.2);
          color: #EF4444;
          border: 1px solid #EF4444;
        }
        
        /* ===== FOOTER ===== */
        footer {
          background: var(--primary);
          color: white;
          padding: 4rem 5% 2rem;
        }
        
        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }
        
        .footer-logo {
          font-family: 'Playfair Display', serif;
          font-size: 2rem;
          font-weight: 900;
          margin-bottom: 1rem;
        }
        
        .footer-description {
          color: rgba(255, 255, 255, 0.7);
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
        }
        
        .social-icon {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .social-icon:hover {
          background: var(--accent);
          transform: translateY(-3px);
        }
        
        .footer-section h4 {
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }
        
        .footer-section ul {
          list-style: none;
        }
        
        .footer-section li {
          margin-bottom: 0.8rem;
        }
        
        .footer-section a {
          color: rgba(255, 255, 255, 0.7);
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .footer-section a:hover {
          color: var(--accent);
        }
        
        .footer-bottom {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 2rem;
          text-align: center;
          color: rgba(255, 255, 255, 0.5);
        }
        
        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .nav-links {
            gap: 1.5rem;
          }
          
          .contact-container,
          .footer-content {
            grid-template-columns: 1fr;
          }
          
          .products-grid {
            grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          }
        }
        
        @media (max-width: 768px) {
          nav {
            flex-direction: column;
            gap: 1rem;
            padding: 1rem 5%;
          }
          
          .hero {
            padding: 6rem 5% 3rem;
          }
          
          .about,
          .products,
          .contact {
            padding: 4rem 5%;
          }
          
          .about-content {
            grid-template-columns: 1fr;
          }
        }
          /* ===== WHATSAPP FLOATING BUTTON ===== */
          .whatsapp-float {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 60px;
            height: 60px;
            background: #25D366;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 8px 20px rgba(37, 211, 102, 0.4);
            z-index: 1000;
            transition: all 0.3s ease;
            text-decoration: none;
            animation: pulse 2s infinite;
          }
                
          .whatsapp-float:hover {
            transform: scale(1.1) translateY(-5px);
            box-shadow: 0 12px 30px rgba(37, 211, 102, 0.6);
            animation: none;
          }
                
          .whatsapp-float svg {
            filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
          }
                
          @keyframes pulse {
            0%, 100% {
              box-shadow: 0 8px 20px rgba(37, 211, 102, 0.4);
            }
            50% {
              box-shadow: 0 8px 30px rgba(37, 211, 102, 0.7);
            }
          }
                
          /* Mobile responsive */
          @media (max-width: 768px) {
            .whatsapp-float {
              bottom: 20px;
              right: 20px;
              width: 55px;
              height: 55px;
            }
                
            .whatsapp-float svg {
              width: 28px;
              height: 28px;
            }
          }
      `}</style>

      {/* NAVIGATION */}
      <nav>
        <div className="logo">YourCompany</div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#products">Products</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* HERO SECTION */}
      <section id="home" className="hero">
        <div className="hero-content">
          <h1>
            Building Tomorrow's <br />
            <span className="hero-highlight">Solutions Today</span>
          </h1>
          <p className="hero-subtitle">
            We deliver innovative products and services that transform businesses 
            and drive sustainable growth in the digital age.
          </p>
          <div className="cta-buttons">
            <a href="#products" className="btn btn-primary">Explore Products</a>
            <a href="#contact" className="btn btn-secondary">Get in Touch</a>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="about">
        <div className="section-header">
          <span className="section-label">About Us</span>
          <h2 className="section-title">Why Choose Us</h2>
          <p className="section-description">
            We combine expertise, innovation, and dedication to deliver 
            exceptional results that exceed expectations.
          </p>
        </div>
        
        <div className="about-content">
          <div className="about-card">
            <div className="about-icon">🎯</div>
            <h3>Mission Driven</h3>
            <p>
              Committed to delivering excellence in every project. Our mission 
              is to create lasting value through innovative solutions and 
              uncompromising quality.
            </p>
          </div>
          
          <div className="about-card">
            <div className="about-icon">⚡</div>
            <h3>Fast & Reliable</h3>
            <p>
              Swift execution without compromising quality. We understand 
              the importance of deadlines and deliver on time, every time.
            </p>
          </div>
          
          <div className="about-card">
            <div className="about-icon">🏆</div>
            <h3>Proven Excellence</h3>
            <p>
              Years of industry experience and countless successful projects. 
              Our track record speaks for itself in delivering exceptional outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section id="products" className="products">
        <div className="section-header">
          <span className="section-label">Our Products</span>
          <h2 className="section-title">Featured Solutions</h2>
          <p className="section-description">
            Discover our range of innovative products designed to meet 
            your business needs and drive success.
          </p>
        </div>
        
        <div className="products-grid">
          <div className="product-card">
            <div className="product-image" style={{background: 'linear-gradient(135deg, #667EEA 0%, #764BA2 100%)'}}></div>
            <div className="product-info">
              <div className="product-category">Category A</div>
              <h3>Premium Product One</h3>
              <p>
                Advanced solution designed for modern businesses seeking 
                efficiency and scalability in their operations.
              </p>
              <div className="product-features">
                <span className="feature-tag">High Quality</span>
                <span className="feature-tag">Reliable</span>
                <span className="feature-tag">Scalable</span>
              </div>
            </div>
          </div>
          
          <div className="product-card">
            <div className="product-image" style={{background: 'linear-gradient(135deg, #F093FB 0%, #F5576C 100%)'}}></div>
            <div className="product-info">
              <div className="product-category">Category B</div>
              <h3>Enterprise Solution</h3>
              <p>
                Comprehensive enterprise-grade solution with powerful features 
                for large-scale implementations.
              </p>
              <div className="product-features">
                <span className="feature-tag">Enterprise</span>
                <span className="feature-tag">Secure</span>
                <span className="feature-tag">24/7 Support</span>
              </div>
            </div>
          </div>
          
          <div className="product-card">
            <div className="product-image" style={{background: 'linear-gradient(135deg, #4FACFE 0%, #00F2FE 100%)'}}></div>
            <div className="product-info">
              <div className="product-category">Category C</div>
              <h3>Innovation Package</h3>
              <p>
                Cutting-edge technology package featuring the latest innovations 
                to keep your business ahead of the curve.
              </p>
              <div className="product-features">
                <span className="feature-tag">Innovative</span>
                <span className="feature-tag">Modern</span>
                <span className="feature-tag">Future-Ready</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="contact">
        <div className="contact-container">
          <div className="contact-info">
            <h2>Let's Start a Conversation</h2>
            <p>
              Ready to transform your business? Get in touch with us today 
              and let's discuss how we can help you achieve your goals.
            </p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">📧</div>
                <div className="contact-text">info@yourcompany.com</div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📱</div>
                <div className="contact-text">+92 300 1234567</div>
              </div>
              <div className="contact-item">
                <div className="contact-icon">📍</div>
                <div className="contact-text">Lahore, Pakistan</div>
              </div>

              {/* NEW: WhatsApp Button */}
              <a 
                href="https://wa.me/923010550460?text=Hello! I'm interested in your services." 
                target="_blank"
                rel="noopener noreferrer"
                className="contact-item whatsapp-link"
                style={{textDecoration: 'none', color: 'inherit', cursor: 'pointer'}}
              >
                <div className="contact-icon" style={{background: '#25D366'}}>💬</div>
                <div className="contact-text">Chat on WhatsApp</div>
              </a>
            </div>
          </div>
          
          <form className="contact-form" onSubmit={handleSubmit}>
            {formStatus === 'success' && (
              <div className="form-status success">Message sent successfully!</div>
            )}
            {formStatus === 'error' && (
              <div className="form-status error">Failed to send message. Please try again.</div>
            )}
            
            <div className="form-group">
              <label>Your Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                required 
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
              />
            </div>
            
            <div className="form-group">
              <label>Email Address</label>
              <input 
                type="email" 
                placeholder="john@example.com" 
                required 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            
            <div className="form-group">
              <label>Message</label>
              <textarea 
                placeholder="Tell us about your project..." 
                required
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
              ></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary" style={{width: '100%'}}>
              {formStatus === 'sending' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <div>
            <div className="footer-logo">YourCompany</div>
            <p className="footer-description">
              Leading provider of innovative solutions for modern businesses. 
              Committed to excellence and customer satisfaction.
            </p>
            <div className="social-links">
              <div className="social-icon">📘</div>
              <div className="social-icon">🐦</div>
              <div className="social-icon">💼</div>
              <div className="social-icon">📸</div>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About Us</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#careers">Careers</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Resources</h4>
            <ul>
              <li><a href="#blog">Blog</a></li>
              <li><a href="#case-studies">Case Studies</a></li>
              <li><a href="#support">Support</a></li>
              <li><a href="#faq">FAQ</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Legal</h4>
            <ul>
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>© 2026 YourCompany. All rights reserved.</p>
        </div>
      </footer>
      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/923001234567?text=Hello!%20I'm%20interested%20in%20your%20services."
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float"
        aria-label="Chat on WhatsApp"
      >
        {/* Original WhatsApp Icon SVG */}
        <svg viewBox="0 0 32 32" fill="white" width="32" height="32">
          <path d="M16.002 0h-.004C7.164 0 0 7.163 0 16c0 3.5 1.128 6.744 3.046 9.378L1.055 31l5.79-1.932A15.936 15.936 0 0 0 16.002 32C24.838 32 32 24.837 32 16S24.838 0 16.002 0zm9.382 22.596c-.397 1.12-1.975 2.05-3.227 2.314-.858.176-1.978.318-5.75-1.234-4.841-1.992-7.97-6.827-8.21-7.144-.234-.317-1.922-2.558-1.922-4.877 0-2.318 1.217-3.458 1.649-3.93.432-.471.943-.589 1.258-.589.314 0 .629.003.904.017.29.014.678-.11 1.06.808.397.955 1.357 3.311 1.476 3.552.12.24.199.52.04.837-.158.317-.238.515-.475.793-.238.278-.499.621-.714.833-.237.238-.484.494-.208.97.276.471 1.227 2.023 2.632 3.278 1.808 1.614 3.333 2.117 3.805 2.356.471.238.746.199 1.02-.12.277-.318 1.19-1.39 1.507-1.867.318-.478.636-.398 1.073-.238.437.159 2.775 1.31 3.25 1.548.476.238.793.357.904.556.12.199.12 1.15-.277 2.27z"/>
        </svg>
      </a>
    </div>
  );
}
