import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = ({ heroImage }) => {
    return (
        <section className="hero-section relative">
            <div className="container">
                <div className="hero-grid">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="flex items-center gap-2 mb-6 px-4 py-2 bg-primary/10 border border-primary/20 rounded-full w-fit">
                            <Zap size={14} className="text-primary" />
                            <span className="text-[10px] font-black uppercase tracking-widest text-primary">Industrial Grade Hardware</span>
                        </div>
                        <h1 className="tracking-tighter" style={{ color: 'var(--text-main)' }}>
                            Power Your <br />
                            <span className="text-gradient">Inventions</span>
                        </h1>
                        <p className="hero-desc text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                            Hardvanta Technologies provides the precise electronic components and high-performance sensors your next-gen industrial projects demand.
                        </p>
                        <div className="btn-group">
                            <Link to="/store" className="btn btn-primary shadow-2xl shadow-primary/20">
                                Shop Catalog <ArrowRight size={18} style={{ marginLeft: '8px' }} />
                            </Link>
                            <Link to="/solutions" className="btn btn-outline hover:bg-primary/5" style={{ color: 'var(--text-main)', borderColor: 'var(--border)' }}>
                                Solutions
                            </Link>
                        </div>

                        <div className="stats-grid">
                            <div className="stat-item">
                                <h3 className="tracking-tighter" style={{ color: 'var(--text-main)' }}>100k+</h3>
                                <p style={{ color: 'var(--text-muted)' }}>Units Stocked</p>
                            </div>
                            <div className="stat-item">
                                <h3 className="tracking-tighter" style={{ color: 'var(--text-main)' }}>24/7</h3>
                                <p style={{ color: 'var(--text-muted)' }}>Global Support</p>
                            </div>
                            <div className="stat-item">
                                <h3 className="tracking-tighter" style={{ color: 'var(--text-main)' }}>99.9%</h3>
                                <p style={{ color: 'var(--text-muted)' }}>Uptime Rate</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="hero-image-container"
                    >
                        <div className="relative group">
                            <img
                                src={heroImage || "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1200"}
                                alt="Hardvanta Electronics"
                                className="main-hero-img shadow-2xl"
                                style={{ borderColor: 'var(--border)' }}
                            />
                            {/* Floating decorative element */}
                            <motion.div
                                animate={{ y: [0, -10, 0] }}
                                transition={{ duration: 4, repeat: Infinity }}
                                className="absolute -bottom-10 -left-10 glass-card"
                                style={{ padding: '24px', borderRadius: '24px' }}
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center text-primary">
                                        <Cpu size={24} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase" style={{ color: 'var(--text-muted)' }}>Latest Core</p>
                                        <p className="text-sm font-bold" style={{ color: 'var(--text-main)' }}>Atmos Pro X1</p>
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
