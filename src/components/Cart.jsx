import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, CreditCard, Lock, CheckCircle2, ShoppingCart, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, total, clearCart } = useCart();
    const [isCheckout, setIsCheckout] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleCheckout = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            setTimeout(() => {
                setIsSuccess(false);
                setIsCheckout(false);
                setIsCartOpen(false);
                clearCart();
            }, 3000);
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => { if (!isProcessing) setIsCartOpen(false); }}
                        className="fixed inset-0 bg-bg-dark/90 backdrop-blur-md z-[100]"
                    />
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 200 }}
                        className="fixed right-0 top-0 h-full w-full max-w-xl bg-bg-dark z-[101] shadow-2xl flex flex-col border-l border-white/5"
                    >
                        {/* Header */}
                        <div className="p-10 border-b border-white/5 flex items-center justify-between">
                            <div>
                                <h2 className="text-3xl font-black flex items-center gap-4 text-white">
                                    <ShoppingCart size={32} className="text-primary" />
                                    Your Cart
                                </h2>
                                <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em] mt-2">Enterprise Components</p>
                            </div>
                            <button
                                onClick={() => setIsCartOpen(false)}
                                className="w-12 h-12 flex items-center justify-center hover:bg-white/5 rounded-2xl transition-all"
                            >
                                <X size={28} className="text-slate-500" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto p-10 space-y-8">
                            {cart.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
                                    <ShoppingCart size={64} className="mb-6" />
                                    <p className="text-xl font-bold">Your cart is empty</p>
                                </div>
                            ) : isSuccess ? (
                                <div className="h-full flex flex-col items-center justify-center text-center">
                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center text-white mb-8 shadow-2xl shadow-green-500/20">
                                        <CheckCircle2 size={48} />
                                    </motion.div>
                                    <h3 className="text-4xl font-black mb-4">Success!</h3>
                                    <p className="text-slate-400 font-medium max-w-sm mx-auto">Your hardware is being prepared for global express shipment.</p>
                                </div>
                            ) : (
                                cart.map((item) => (
                                    <motion.div key={item.id} className="flex gap-8 p-6 rounded-[2rem] bg-white/5 border border-white/5">
                                        <div className="w-24 h-24 shrink-0 rounded-2xl overflow-hidden shadow-xl">
                                            <img src={item.image} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1 space-y-4">
                                            <div className="flex justify-between items-start">
                                                <h4 className="text-lg font-bold text-white leading-tight">{item.name}</h4>
                                                <button onClick={() => removeFromCart(item.id)} className="text-slate-600 hover:text-red-400 transition-colors">
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                            <div className="flex items-center justify-between">
                                                <p className="text-2xl font-black text-primary">${item.price}</p>
                                                <div className="flex items-center bg-black/40 rounded-xl p-1 border border-white/10">
                                                    <button onClick={() => updateQuantity(item.id, -1)} className="w-8 h-8 flex items-center justify-center hover:text-white text-slate-500"><Minus size={14} /></button>
                                                    <span className="text-sm font-black w-10 text-center text-white">{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, 1)} className="w-8 h-8 flex items-center justify-center hover:text-white text-slate-500"><Plus size={14} /></button>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Summary */}
                        {cart.length > 0 && !isSuccess && (
                            <div className="p-10 border-t border-white/5 bg-black/20">
                                <div className="space-y-4 mb-10">
                                    <div className="flex justify-between text-slate-500 font-bold uppercase text-[10px] tracking-widest">
                                        <span>Subtotal</span>
                                        <span className="text-white">${total.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between items-end">
                                        <span className="text-4xl font-black text-white">${total.toFixed(2)}</span>
                                        <div className="flex items-center gap-1.5 text-green-500">
                                            <ShieldCheck size={16} />
                                            <span className="text-[10px] font-black uppercase tracking-widest">Secured Payment</span>
                                        </div>
                                    </div>
                                </div>

                                {isCheckout ? (
                                    <div className="space-y-6">
                                        <div className="p-6 rounded-3xl bg-white/5 border border-white/5 space-y-6">
                                            <input placeholder="Card Number" className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-primary font-bold" defaultValue="4242 4242 4242 4242" />
                                            <div className="grid grid-cols-2 gap-4">
                                                <input placeholder="MM/YY" className="bg-black/40 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-primary font-bold" defaultValue="12/26" />
                                                <input placeholder="CVC" className="bg-black/40 border border-white/10 rounded-xl p-4 text-white outline-none focus:border-primary font-bold" defaultValue="123" />
                                            </div>
                                        </div>
                                        <button onClick={handleCheckout} disabled={isProcessing} className="w-full btn btn-primary py-5 text-xl font-black">
                                            {isProcessing ? "Authorizing..." : "Pay Securely Now"}
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <button onClick={() => setIsCheckout(true)} className="w-full btn btn-primary py-6 text-xl font-black group">
                                            Checkout Securely
                                            <Lock size={20} className="ml-3 group-hover:scale-110 transition-transform" />
                                        </button>
                                        <Link
                                            to="/cart"
                                            onClick={() => setIsCartOpen(false)}
                                            className="block text-center text-sm font-bold text-slate-500 hover:text-white transition-all uppercase tracking-widest"
                                        >
                                            View Full Cart Page
                                        </Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default Cart;
