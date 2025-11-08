import React from 'react';
import './App.css';

function App() {

  const packs = [
    { id: 1, name: 'Professional', icon: '💼', description: 'Corporate & LinkedIn ready' },
    { id: 2, name: 'Casual', icon: '👕', description: 'Relaxed & approachable' },
    { id: 3, name: 'Social Media', icon: '📱', description: 'Instagram & TikTok worthy' },
    { id: 4, name: 'Dating', icon: '❤️', description: 'Stand out on dating apps' },
    { id: 5, name: 'Creative', icon: '🎨', description: 'Artistic & unique styles' },
    { id: 6, name: 'Retro', icon: '📼', description: 'Vintage vibes' },
    { id: 7, name: 'Neon', icon: '💫', description: 'Bold & futuristic' },
    { id: 8, name: 'Vacation', icon: '🏖️', description: 'Travel & adventure ready' },
    { id: 9, name: 'Misc', icon: '✨', description: 'Surprise styles' }
  ];

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      monthlyPrice: 19,
      annualPrice: 190,
      images: 50,
      savings: 38,
      popular: false
    },
    {
      id: 'pro',
      name: 'Pro',
      monthlyPrice: 39,
      annualPrice: 390,
      images: 100,
      savings: 78,
      popular: true
    },
    {
      id: 'premium',
      name: 'Premium',
      monthlyPrice: 59,
      annualPrice: 590,
      images: 200,
      savings: 118,
      popular: false
    }
  ];

  const features = [
    {
      icon: '🤖',
      title: 'AI-Powered Magic',
      description: 'State-of-the-art AI transforms your selfies into professional headshots in minutes'
    },
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Get your AI-generated headshots in minutes, not days like traditional photography'
    },
    {
      icon: '🎯',
      title: 'Multiple Styles',
      description: 'Choose from 9 different packs to match any occasion or platform'
    },
    {
      icon: '💎',
      title: 'Studio Quality',
      description: 'Professional-grade results without the expensive photoshoot'
    },
    {
      icon: '🔄',
      title: 'Unlimited Variations',
      description: 'Generate as many variations as you need within your plan limits'
    },
    {
      icon: '🔒',
      title: 'Privacy First',
      description: 'Your photos are secure and private, never shared or used for training'
    }
  ];

  const scrollToPricing = () => {
    document.getElementById('pricing').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <span className="logo-icon">📸</span>
              <span className="logo-text">FlowPic</span>
            </div>
            <button className="cta-button" onClick={scrollToPricing}>Get Started</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="badge">AI-Powered Headshot Generation</div>
            <h1 className="hero-title">
              Transform Your Selfies Into
              <span className="gradient-text"> Professional Headshots</span>
            </h1>
            <p className="hero-subtitle">
              Skip the expensive photoshoot. Get studio-quality AI headshots in minutes for LinkedIn,
              dating apps, social media, and more.
            </p>
            <div className="hero-cta">
              <button className="primary-button" onClick={scrollToPricing}>
                Start Creating Now
                <span className="arrow">→</span>
              </button>
              <div className="trust-indicators">
                <span>✓ No credit card required</span>
                <span>✓ 2 months free on annual plan</span>
              </div>
            </div>
            <div className="social-proof">
              <div className="avatars">
                <div className="avatar">👨</div>
                <div className="avatar">👩</div>
                <div className="avatar">👨‍💼</div>
                <div className="avatar">👩‍💼</div>
              </div>
              <p><strong>10,000+</strong> professionals trust FlowPic</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose FlowPic?</h2>
            <p>Professional headshots made simple with AI technology</p>
          </div>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get professional headshots in 3 simple steps</p>
          </div>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <div className="step-content">
                <h3>Upload Your Selfies</h3>
                <p>Upload a few selfies from different angles. The more variety, the better results!</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <div className="step-content">
                <h3>Choose Your Style</h3>
                <p>Select from 9 different packs and choose how many images you want to generate</p>
              </div>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-content">
                <h3>Get Your Headshots</h3>
                <p>Our AI works its magic and delivers studio-quality headshots in minutes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Packs Showcase */}
      <section className="packs">
        <div className="container">
          <div className="section-header">
            <h2>Choose Your Style</h2>
            <p>9 different packs to match any occasion</p>
          </div>
          <div className="packs-grid">
            {packs.map((pack) => (
              <div key={pack.id} className="pack-card">
                <div className="pack-icon">{pack.icon}</div>
                <h3>{pack.name}</h3>
                <p>{pack.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="container">
          <div className="section-header">
            <h2>Simple, Transparent Pricing</h2>
            <p>Save 2 months with annual billing</p>
          </div>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <div key={plan.id} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <h3>{plan.name}</h3>
                <div className="price">
                  <span className="price-amount">${plan.monthlyPrice}</span>
                  <span className="price-period">/month</span>
                </div>
                <div className="annual-price">
                  ${plan.annualPrice}/year (save ${plan.savings})
                </div>
                <div className="plan-features">
                  <div className="plan-feature">
                    <span className="check">✓</span>
                    <span>{plan.images} AI headshots/month</span>
                  </div>
                  <div className="plan-feature">
                    <span className="check">✓</span>
                    <span>All 9 style packs</span>
                  </div>
                  <div className="plan-feature">
                    <span className="check">✓</span>
                    <span>High-resolution downloads</span>
                  </div>
                  <div className="plan-feature">
                    <span className="check">✓</span>
                    <span>Commercial license</span>
                  </div>
                  <div className="plan-feature">
                    <span className="check">✓</span>
                    <span>Priority support</span>
                  </div>
                  <div className="plan-feature">
                    <span className="check">✓</span>
                    <span>2 months free annually</span>
                  </div>
                </div>
                <button className={`plan-button ${plan.popular ? 'primary' : 'secondary'}`}>
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="final-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Photos?</h2>
            <p>Join thousands of professionals using FlowPic for their headshots</p>
            <button className="primary-button large" onClick={scrollToPricing}>
              Start Creating Now
              <span className="arrow">→</span>
            </button>
            <p className="guarantee">30-day money-back guarantee • Cancel anytime</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo">
                <span className="logo-icon">📸</span>
                <span className="logo-text">FlowPic</span>
              </div>
              <p>AI-powered professional headshots</p>
            </div>
            <div className="footer-links">
              <div className="footer-column">
                <h4>Product</h4>
                <a href="#features">Features</a>
                <a href="#pricing">Pricing</a>
                <a href="#how-it-works">How it Works</a>
              </div>
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#about">About</a>
                <a href="#blog">Blog</a>
                <a href="#contact">Contact</a>
              </div>
              <div className="footer-column">
                <h4>Legal</h4>
                <a href="#privacy">Privacy</a>
                <a href="#terms">Terms</a>
                <a href="#security">Security</a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 FlowPic. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
