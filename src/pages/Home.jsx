import React from 'react';
import Hero from '../components/Hero';
import ProductSection from '../components/ProductSection';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <main className="relative overflow-hidden">
            {/* Background Decorations */}
            <div className="blur-blob blob-primary -top-40 -right-40"></div>
            <div className="blur-blob blob-pink bottom-1/2 -left-40"></div>

            <Hero />

            {/* Trusted By Section */}
            <section className="relative py-24 border-y border-white/5 bg-white/[0.02]">
                <div className="container">
                    <p className="text-center text-[10px] font-black uppercase tracking-[0.4em] mb-12" style={{ color: 'var(--text-muted)' }}>Authorized Supply Chain Partners</p>
                    <div className="flex justify-center items-center gap-16 md:gap-24 flex-wrap opacity-20 grayscale" style={{ color: 'var(--text-main)' }}>
                        <span className="text-3xl font-black tracking-tighter">FEDEX</span>
                        <span className="text-3xl font-black tracking-tighter">DHL</span>
                        <span className="text-3xl font-black tracking-tighter">UPS</span>
                        <span className="text-3xl font-black tracking-tighter">MAERSK</span>
                        <span className="text-3xl font-black tracking-tighter">NI</span>
                    </div>
                </div>
            </section>

            <ProductSection />

            {/* CTA Section */}
            <section className="py-32">
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="glass-card text-center relative overflow-hidden"
                        style={{ padding: '100px 60px' }}
                    >
                        <div className="relative z-10">
                            <h2 className="text-7xl font-black mb-8 tracking-tighter" style={{ color: 'var(--text-main)' }}>
                                Stay Ahead of <span className="text-gradient">Innovation</span>
                            </h2>
                            <p className="text-xl mb-12 max-w-2xl mx-auto font-medium leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                Join the global network of specialized engineers receiving priority access to pre-release hardware and technical documentation.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                                <input
                                    type="email"
                                    placeholder="your@work-email.com"
                                    className="flex-grow border p-5 rounded-2xl outline-none focus:border-primary transition-colors font-bold"
                                    style={{
                                        backgroundColor: 'var(--bg-dark)',
                                        borderColor: 'var(--border)',
                                        color: 'var(--text-main)'
                                    }}
                                />
                                <button className="btn btn-primary px-10 whitespace-nowrap">Join Network</button>
                            </div>
                        </div>

                        {/* Decoration for CTA */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-primary/5 blur-[120px] -z-10"></div>
                    </motion.div>
                </div>
            </section>
        </main>
    );
};

export default Home;
