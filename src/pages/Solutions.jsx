import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Zap, Globe, ArrowRight, Settings, BarChart, Layers, Blocks, Radio, CpuIcon, Cloud, Search, Workflow, Rocket, CheckCircle2 } from 'lucide-react';

const solutions = [
    {
        title: "Industrial Automation",
        desc: "Precision control systems and AI-driven robotics for the next generation of smart factories. Our hardware bridges the gap between digital instructions and physical movement with micro-millimeter accuracy.",
        icon: Settings,
        color: "#818cf8",
        features: ["Robotic Coordination", "Sensory Feedback", "PLC Integration"]
    },
    {
        title: "Edge Cloud Infrastructure",
        desc: "Decentralized computing nodes built to process data where it originates. We provide high-density processing units that survive harsh industrial environments while delivering sub-10ms latency.",
        icon: Cloud,
        color: "#ec4899",
        features: ["Low Latency", "Local AI Processing", "Environment Hardened"]
    },
    {
        title: "Quantum Networking",
        desc: "Secure, high-bandwidth communication protocols for mission-critical data transmission. Our transceivers use advanced error correction to ensure zero-packet loss in electromagnetic interference zones.",
        icon: Radio,
        color: "#6366f1",
        features: ["ECC Correction", "EMI Shielding", "Gbps Throughput"]
    },
    {
        title: "Hardware Security",
        desc: "Root-of-trust silicon architecture designed to protect intellectual property and sensitive industrial data at the hardware level. Secure boot and real-time encryption come standard.",
        icon: ShieldCheck,
        color: "#10b981",
        features: ["Secure Boot", "On-chip Encryption", "Tamper Detection"]
    }
];

const processSteps = [
    {
        step: "01",
        title: "Strategic Audit",
        desc: "Detailed forensic analysis of existing infrastructure bottlenecks and operational load dynamics to identify optimization vectors.",
        icon: Search,
        tags: ["Gap Analysis", "Load Testing"]
    },
    {
        step: "02",
        title: "Rapid Prototyping",
        desc: "Agile development of custom silicon-level configurations and high-fidelity sensor arrays specifically tailored to your technical blueprint.",
        icon: Workflow,
        tags: ["Custom PCB", "Firmware"]
    },
    {
        step: "03",
        title: "Global Deployment",
        desc: "Seamless full-scale integration across international nodes, backed by 24/7 mission-critical engineering oversight and real-time monitoring.",
        icon: Rocket,
        tags: ["Scalability", "24/7 Support"]
    }
];

const Solutions = () => {
    return (
        <main className="relative overflow-hidden pt-40 pb-24">
            {/* Background Decorations */}
            <div className="blur-blob blob-primary top-20 -left-60"></div>
            <div className="blur-blob blob-pink bottom-40 -right-60"></div>

            <div className="container">
                {/* Hero section for Solutions */}
                <div className="text-center max-w-4xl mx-auto mb-32">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="text-primary font-black uppercase tracking-[0.3em] text-xs mb-6 block">Industrial Frameworks</span>
                        <h1 className="text-7xl font-black mb-10 tracking-tighter leading-none" style={{ color: 'var(--text-main)' }}>
                            Future-Proof <span className="text-gradient">Architectures</span>
                        </h1>
                        <p className="hero-desc mx-auto text-xl" style={{ maxWidth: '700px', color: 'var(--text-muted)' }}>
                            We don't just sell components; we engineer the systems that power global infrastructure. From the edge to the core, Hardvanta is the standard for reliability.
                        </p>
                    </motion.div>
                </div>

                {/* Solutions Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {solutions.map((sol, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.6 }}
                            className="glass-card group"
                        >
                            <div className="flex flex-col md:flex-row gap-10">
                                <div
                                    className="animate-float"
                                    style={{
                                        backgroundColor: sol.color + '15',
                                        color: sol.color,
                                        padding: '30px',
                                        borderRadius: '32px',
                                        width: 'fit-content',
                                        height: 'fit-content',
                                        border: `1px solid ${sol.color}20`
                                    }}
                                >
                                    <sol.icon size={56} />
                                </div>
                                <div className="flex-1">
                                    <h2 className="text-3xl font-bold mb-4 group-hover:text-primary transition-colors" style={{ color: 'var(--text-main)' }}>{sol.title}</h2>
                                    <p className="text-lg mb-8 leading-relaxed text-justify" style={{ color: 'var(--text-muted)' }}>
                                        {sol.desc}
                                    </p>
                                    <div className="flex flex-wrap gap-3 mb-8">
                                        {sol.features.map((feat, idx) => (
                                            <span
                                                key={idx}
                                                className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold"
                                                style={{ color: 'var(--text-muted)' }}
                                            >
                                                {feat}
                                            </span>
                                        ))}
                                    </div>
                                    <button className="flex items-center gap-3 text-primary font-black uppercase tracking-widest text-xs group/btn">
                                        View Case Study
                                        <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Industrial Process / Timeline - NEW REDESIGN */}
                <section className="mt-60">
                    <div className="text-center mb-32">
                        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary mb-4 block">Execution Excellence</span>
                        <h2 className="text-6xl font-black mb-6 tracking-tight" style={{ color: 'var(--text-main)' }}>The Hardvanta <span className="text-gradient">Workflow</span></h2>
                        <p style={{ color: 'var(--text-muted)', fontWeight: 'bold' }} className="max-w-2xl mx-auto">A rigorous, data-driven approach to complex industrial challenges.</p>
                    </div>

                    <div className="max-w-5xl mx-auto space-y-12">
                        {processSteps.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: idx % 2 === 0 ? -30 : 30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="glass-card relative border-l-4 border-primary"
                                style={{ padding: '60px' }}
                            >
                                <div className="flex flex-col md:flex-row gap-12 items-center">
                                    <div className="relative">
                                        <div className="w-24 h-24 bg-primary rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-primary/40 rotate-12 group-hover:rotate-0 transition-transform duration-500">
                                            <item.icon size={40} />
                                        </div>
                                        <span className="absolute -top-6 -left-6 text-6xl font-black text-primary/10 select-none">
                                            {item.step}
                                        </span>
                                    </div>

                                    <div className="flex-1 text-center md:text-left">
                                        <div className="flex flex-wrap justify-center md:justify-start gap-4 mb-4">
                                            {item.tags.map((tag, tIdx) => (
                                                <span key={tIdx} className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                                                    <CheckCircle2 size={12} /> {tag}
                                                </span>
                                            ))}
                                        </div>
                                        <h3 className="text-4xl font-black mb-6 tracking-tight" style={{ color: 'var(--text-main)' }}>{item.title}</h3>
                                        <p className="text-xl leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                                            {item.desc}
                                        </p>
                                    </div>

                                    <div className="hidden lg:block">
                                        <ArrowRight size={48} className="text-primary/20" />
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </section>

                {/* CTA Full Width */}
                <motion.section
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="mt-60 p-20 rounded-[80px] bg-primary relative overflow-hidden group shadow-2xl shadow-primary/20"
                >
                    <div className="relative z-10 text-center text-white">
                        <h2 className="text-6xl font-black mb-8">Ready to Scale Your Infrastructure?</h2>
                        <p className="text-white/80 text-xl font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
                            Consult with our senior hardware architects today and build the foundation for your next decade of industrial innovation.
                        </p>
                        <button className="px-12 py-6 bg-white text-primary rounded-2xl font-black text-xl hover:scale-105 transition-transform shadow-2xl">
                            Request Architecture Review
                        </button>
                    </div>
                    {/* Decorative Blobs for CTA */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/20 blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-black/20 blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
                </motion.section>
            </div>
        </main>
    );
};

export default Solutions;
