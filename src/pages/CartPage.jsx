import React from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowLeft, ShoppingBag, ShieldCheck, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, total } = useCart();

    if (cart.length === 0) {
        return (
            <main className="container pt-48 pb-24 text-center">
                <div style={{ opacity: 0.3, marginBottom: '32px' }}>
                    <ShoppingBag size={120} style={{ margin: '0 auto' }} />
                </div>
                <h1 className="text-4xl font-black mb-6">Your Cart is Empty</h1>
                <p className="hero-desc mb-12">Looks like you haven't added any premium components to your cart yet.</p>
                <Link to="/store" className="btn btn-primary px-12 py-5">
                    Start Shopping
                </Link>
            </main>
        );
    }

    return (
        <main className="container pt-40 pb-24">
            <Link to="/store" className="nav-item mb-12 inline-flex items-center gap-2 hover:text-primary transition-all">
                <ArrowLeft size={18} /> Back to Catalog
            </Link>

            <h1 className="text-6xl font-black mb-16">Shopping <span className="text-gradient">Cart</span></h1>

            <div className="grid grid-cols-3 gap-16">
                {/* Items List */}
                <div className="col-span-2 space-y-8">
                    {cart.map((item) => (
                        <motion.div
                            layout
                            key={item.id}
                            className="product-card"
                            style={{ display: 'flex', gap: '32px', padding: '32px', alignItems: 'center' }}
                        >
                            <img src={item.image} style={{ width: '160px', height: '160px', borderRadius: '24px', objectFit: 'cover' }} />
                            <div style={{ flex: 1 }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                                    <h3 style={{ fontSize: '24px' }}>{item.name}</h3>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer' }}
                                    >
                                        <Trash2 size={24} />
                                    </button>
                                </div>
                                <p style={{ color: '#818cf8', fontWeight: '800', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '24px' }}>{item.category}</p>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '20px', backgroundColor: 'black', padding: '8px 16px', borderRadius: '16px', border: '1px solid rgba(255,255,255,0.1)' }}>
                                        <button onClick={() => updateQuantity(item.id, -1)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><Minus size={18} /></button>
                                        <span style={{ fontSize: '20px', fontWeight: '900', color: 'white', width: '30px', textAlign: 'center' }}>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, 1)} style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}><Plus size={18} /></button>
                                    </div>
                                    <span style={{ fontSize: '32px', fontWeight: '900' }}>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Summary Section */}
                <div className="col-span-1">
                    <div className="product-card" style={{ position: 'sticky', top: '120px', padding: '40px' }}>
                        <h2 style={{ fontSize: '28px', marginBottom: '32px' }}>Order Summary</h2>
                        <div style={{ spaceY: '24px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: '#94a3b8' }}>
                                <p style={{ fontWeight: '700' }}>Subtotal</p>
                                <p style={{ fontWeight: '800' }}>${total.toFixed(2)}</p>
                            </div>
                            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', color: '#94a3b8' }}>
                                <p style={{ fontWeight: '700' }}>Shipping</p>
                                <p style={{ fontWeight: '800', color: '#10b981' }}>Calculated at Checkout</p>
                            </div>
                            <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '24px', marginBottom: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                                <p style={{ fontSize: '18px', fontWeight: '700' }}>Total</p>
                                <p style={{ fontSize: '48px', fontWeight: '900', color: 'white' }}>${total.toFixed(2)}</p>
                            </div>
                        </div>

                        <button className="btn btn-primary w-full py-6 text-xl mb-6 shadow-2xl">
                            Proceed to Checkout <CreditCard size={24} style={{ marginLeft: '12px' }} />
                        </button>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', justifyContent: 'center', opacity: 0.5 }}>
                            <ShieldCheck size={20} className="text-primary" />
                            <p style={{ fontSize: '12px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px' }}>256-bit Secure Gateway</p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default CartPage;
