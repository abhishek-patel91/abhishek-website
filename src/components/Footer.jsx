import React from 'react';
import { Cpu, Github, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="footer-section">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link to="/" className="brand-link" style={{ marginBottom: '24px' }}>
                            <div className="brand-icon">
                                <Cpu size={24} />
                            </div>
                            <span className="brand-text">Hardvanta <span className="text-primary">Tech</span></span>
                        </Link>
                        <p className="footer-desc">
                            Empowering engineers with high-performance electronic components and specialized hardware solutions globally.
                        </p>
                        <div className="social-links">
                            <a href="#" className="social-icon"><Twitter size={18} /></a>
                            <a href="#" className="social-icon"><Github size={18} /></a>
                            <a href="#" className="social-icon"><Linkedin size={18} /></a>
                        </div>
                    </div>

                    <div className="footer-column">
                        <h4>Store</h4>
                        <ul>
                            <li><Link to="/store">Processors</Link></li>
                            <li><Link to="/store">Sensors</Link></li>
                            <li><Link to="/store">Industrial Chips</Link></li>
                            <li><Link to="/store">Networking</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Company</h4>
                        <ul>
                            <li><Link to="/">About Us</Link></li>
                            <li><Link to="/">Solutions</Link></li>
                            <li><Link to="/">Technical Blog</Link></li>
                            <li><Link to="/">Careers</Link></li>
                        </ul>
                    </div>

                    <div className="footer-column">
                        <h4>Contact</h4>
                        <ul className="contact-list">
                            <li><MapPin size={16} /> Silicon Valley, CA</li>
                            <li><Phone size={16} /> +1 (555) 000-TECH</li>
                            <li><Mail size={16} /> contact@hardvanta.io</li>
                        </ul>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>© 2026 Hardvanta Technologies Inc. All rights reserved.</p>
                    <div className="legal-links">
                        <a href="#">Privacy</a>
                        <a href="#">Terms</a>
                        <a href="#">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
