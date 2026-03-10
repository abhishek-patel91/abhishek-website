import React, { useState, useEffect } from 'react';
import { ShoppingCart, Star, Plus, Search, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { useLocation } from 'react-router-dom';

const allProducts = [
    { id: 1, name: 'Atmos Pro Microcontroller', category: 'Processors', price: 45.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
    { id: 2, name: 'Precision Laser Sensor L2', category: 'Sensors', price: 89.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1555664424-778a1e5e1b48?auto=format&fit=crop&q=80&w=800' },
    { id: 3, name: 'RTX-800 Graphics Engine', category: 'Chips', price: 299.99, rating: 5.0, image: 'https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&q=80&w=800' },
    { id: 4, name: 'Smart IoT Gateway v3', category: 'Networking', price: 125.50, rating: 4.7, image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&q=80&w=800' },
    { id: 5, name: 'Quantum Core Processor', category: 'Processors', price: 599.99, rating: 4.9, image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800' },
    { id: 6, name: 'Bio-Metric Pulse Sensor', category: 'Sensors', price: 34.50, rating: 4.6, image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800' },
    { id: 7, name: 'Titan Power Supply 850W', category: 'Power', price: 149.00, rating: 4.8, image: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&q=80&w=800' },
    { id: 8, name: 'Neural Link Bridge', category: 'Networking', price: 210.00, rating: 4.5, image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800' },
];

const categories = ['All', 'Processors', 'Sensors', 'Chips', 'Networking', 'Power'];

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const [justAdded, setJustAdded] = useState(false);

    return (
        <div className="product-card">
            <img src={product.image} className="card-img" alt={product.name} />
            <span className="card-cat">{product.category}</span>
            <h3 className="card-title">{product.name}</h3>
            <div className="card-footer">
                <span className="price">${product.price}</span>
                <button
                    onClick={() => { addToCart(product); setJustAdded(true); setTimeout(() => setJustAdded(false), 2000); }}
                    className="add-btn"
                >
                    {justAdded ? <Check size={18} /> : <Plus size={18} />}
                </button>
            </div>
        </div>
    );
};

const Store = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const location = useLocation();

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const q = params.get('q');
        if (q) {
            setSearchQuery(q);
        }
    }, [location.search]);

    const filteredProducts = allProducts.filter((p) => {
        const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCat && matchesSearch;
    });

    return (
        <main className="container pt-40 pb-24">
            <div className="store-header">
                <h1>Digital <span className="text-gradient">Store</span></h1>
                <p className="hero-desc" style={{ margin: '0 auto 40px' }}>Explore our catalog of premium hardware components.</p>
            </div>

            <div className="filter-bar">
                <div className="filter-chips">
                    {categories.map((c) => (
                        <button
                            key={c}
                            onClick={() => setSelectedCategory(c)}
                            className={`filter-btn ${selectedCategory === c ? 'active' : ''}`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
                <div className="search-input-wrapper">
                    <Search className="search-icon" size={18} />
                    <input
                        type="text"
                        placeholder="Search products..."
                        className="search-input"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>

            <div className="product-grid">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((p) => <ProductCard key={p.id} product={p} />)
                ) : (
                    <div style={{ colSpan: 4, textAlign: 'center', padding: '100px 0', opacity: 0.5 }}>
                        <p style={{ fontSize: '24px', fontWeight: '800' }}>No products found matching "{searchQuery}"</p>
                    </div>
                )}
            </div>
        </main>
    );
};

export default Store;
