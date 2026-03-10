import React from 'react';
import { Plus, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const products = [
    { id: 1, name: 'Atmos Pro Microcontroller', category: 'Processors', price: 45.99, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Precision Laser Sensor L2', category: 'Sensors', price: 89.00, image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'RTX-800 Graphics Engine', category: 'Chips', price: 299.99, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'Smart IoT Gateway v3', category: 'Networking', price: 125.50, image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800' },
];

const ProductSection = () => {
    return (
        <section style={{ padding: '80px 0' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '48px', flexWrap: 'wrap', gap: '24px' }}>
                    <div>
                        <h2 style={{ fontSize: '40px', fontWeight: '800', color: 'var(--text-main)' }}>Featured Hardware</h2>
                        <p style={{ color: 'var(--text-muted)', fontSize: '18px' }}>Premium components for mission-critical industrial hardware.</p>
                    </div>
                    <Link to="/store" className="group" style={{ color: 'var(--primary)', fontWeight: '800', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
                        View All Store <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="product-grid">
                    {products.map((p) => (
                        <div key={p.id} className="product-card">
                            <img src={p.image} className="card-img" alt={p.name} />
                            <span className="card-cat">{p.category}</span>
                            <h3 className="card-title" style={{ color: 'var(--text-main)' }}>{p.name}</h3>
                            <div className="card-footer">
                                <span className="price" style={{ color: 'var(--text-main)' }}>${p.price}</span>
                                <Link to="/store" className="add-btn">
                                    <Plus size={18} />
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ProductSection;
