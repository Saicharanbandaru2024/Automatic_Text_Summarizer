import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <Navbar />
      
      <main className="home-main">
        <section className="hero-section">
          <div className="hero-background">
            <div className="hero-shapes">
              <div className="shape shape-1"></div>
              <div className="shape shape-2"></div>
              <div className="shape shape-3"></div>
            </div>
          </div>
          
          <div className="hero-content">
            <div className="hero-text">
              <h1 className="hero-title">
                Transform Documents into <span className="gradient-text">Concise Summaries</span>
              </h1>
              <p className="hero-description">
                Harness the power of SummarIQ to instantly summarize your PDFs and DOCX files. 
                Save time, boost productivity, and get the insights you need in seconds.
              </p>
              <div className="hero-actions">
                <Link to="/signup" className="btn-primary">
                  🚀 Get Started Free
                </Link>
                <Link to="/login" className="btn-secondary">
                  📝 Sign In
                </Link>
              </div>
            </div>
            
            <div className="hero-visual">
              <div className="document-showcase">
                <div className="document doc-1">
                  <div className="doc-icon">📄</div>
                  <div className="doc-content">
                    <div className="doc-lines">
                      <div className="line"></div>
                      <div className="line"></div>
                      <div className="line"></div>
                    </div>
                  </div>
                </div>
                <div className="arrow arrow-1">→</div>
                <div className="summary-box">
                  <div className="summary-icon">🤖</div>
                  <div className="summary-text">
                    <div className="summary-line"></div>
                    <div className="summary-line"></div>
                  </div>
                </div>
                <div className="arrow arrow-2">→</div>
                <div className="result-box">
                  <div className="result-icon">✅</div>
                  <div className="result-text">Summary Ready!</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <h2>🌟 Powerful Features</h2>
              <p>Everything you need to streamline your document workflow</p>
            </div>
            
            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>Lightning Fast</h3>
                <p>Get summaries in seconds, not minutes. Our AI processes documents instantly.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3>High Accuracy</h3>
                <p>Advanced NLP ensures your summaries capture the key points accurately.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📄</div>
                <h3>Multiple Formats</h3>
                <p>Support for PDF and DOCX files. More formats coming soon!</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h3>Secure & Private</h3>
                <p>Your documents are encrypted and never shared with third parties.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">💾</div>
                <h3>Cloud Storage</h3>
                <p>Access your summaries anytime, anywhere with our secure cloud storage.</p>
              </div>
              
              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Analytics</h3>
                <p>Track your usage patterns and optimize your document workflow.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="how-it-works">
          <div className="container">
            <div className="section-header">
              <h2>🔄 How It Works</h2>
              <p>Get started in three simple steps</p>
            </div>
            
            <div className="steps-container">
              <div className="step">
                <div className="step-number">1</div>
                <div className="step-icon">📤</div>
                <h3>Upload Document</h3>
                <p>Drag and drop your PDF or DOCX file or browse from your computer.</p>
              </div>
              
              <div className="step-arrow">→</div>
              
              <div className="step">
                <div className="step-number">2</div>
                <div className="step-icon">🤖</div>
                <h3>AI Processing</h3>
                <p>Our advanced AI analyzes your document and extracts key information.</p>
              </div>
              
              <div className="step-arrow">→</div>
              
              <div className="step">
                <div className="step-number">3</div>
                <div className="step-icon">📋</div>
                <h3>Get Summary</h3>
                <p>Receive a concise, accurate summary ready to use or share.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="pricing-section">
          <div className="container">
            <div className="section-header">
              <h2>💰 Simple Pricing</h2>
              <p>Choose the plan that works best for you</p>
            </div>
            
            <div className="pricing-grid">
              <div className="pricing-card basic">
                <div className="pricing-header">
                  <h3>Starter</h3>
                  <div className="price">
                    <span className="currency">$</span>
                    <span className="amount">0</span>
                    <span className="period">/month</span>
                  </div>
                  <p>Perfect for trying out our service</p>
                </div>
                
                <ul className="pricing-features">
                  <li>✅ 10 documents per month</li>
                  <li>✅ Basic summaries</li>
                  <li>✅ Email support</li>
                  <li>❌ Advanced features</li>
                </ul>
                
                <Link to="/signup" className="pricing-btn">Get Started</Link>
              </div>
              
              <div className="pricing-card pro">
                <div className="pricing-badge">Most Popular</div>
                <div className="pricing-header">
                  <h3>Pro</h3>
                  <div className="price">
                    <span className="currency">$</span>
                    <span className="amount">9.99</span>
                    <span className="period">/month</span>
                  </div>
                  <p>For professionals and teams</p>
                </div>
                
                <ul className="pricing-features">
                  <li>✅ Unlimited documents</li>
                  <li>✅ Advanced summaries</li>
                  <li>✅ Priority support</li>
                  <li>✅ Analytics dashboard</li>
                  <li>✅ API access</li>
                </ul>
                
                <Link to="/signup" className="pricing-btn">Start Free Trial</Link>
              </div>
              
              <div className="pricing-card enterprise">
                <div className="pricing-header">
                  <h3>Enterprise</h3>
                  <div className="price">
                    <span className="currency">Custom</span>
                  </div>
                  <p>For large organizations</p>
                </div>
                
                <ul className="pricing-features">
                  <li>✅ Everything in Pro</li>
                  <li>✅ Custom integrations</li>
                  <li>✅ Dedicated support</li>
                  <li>✅ SLA guarantee</li>
                  <li>✅ On-premise option</li>
                </ul>
                
                <Link to="/contact" className="pricing-btn">Contact Sales</Link>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials-section">
          <div className="container">
            <div className="section-header">
              <h2>💬 What Our Users Say</h2>
              <p>Join thousands of satisfied users worldwide</p>
            </div>
            
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <p>"This tool has revolutionized how I process research papers. What used to take hours now takes seconds!"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">👨‍🎓</div>
                  <div className="author-info">
                    <h4>Dr. Sarah Johnson</h4>
                    <p>Research Scientist</p>
                  </div>
                </div>
              </div>
              
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <p>"As a lawyer, I need to review hundreds of documents daily. This AI summarizer is a game-changer for my workflow."</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">👨‍💼</div>
                  <div className="author-info">
                    <h4>Michael Chen</h4>
                    <p>Corporate Lawyer</p>
                  </div>
                </div>
              </div>
              
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <p>"The accuracy is impressive and the interface is so intuitive. Highly recommend for any content creator!"</p>
                </div>
                <div className="testimonial-author">
                  <div className="author-avatar">👩‍💻</div>
                  <div className="author-info">
                    <h4>Emily Rodriguez</h4>
                    <p>Content Manager</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>🚀 Ready to Transform Your Document Workflow?</h2>
              <p>Join thousands of professionals who are already saving time with AI Summarizer</p>
              <div className="cta-actions">
                <Link to="/signup" className="btn-primary btn-large">
                  Start Free Trial
                </Link>
                <Link to="/demo" className="btn-secondary btn-large">
                  Watch Demo
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
