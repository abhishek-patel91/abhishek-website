import React, { useState } from 'react';
import { ShoppingCart, Cpu, Menu, Search, X, Sun, Moon } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink, useNavigate } from 'react-router-dom';

const Header = () => {
    const { itemCount } = useCart();
    const { theme, toggleTheme } = useTheme();
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/store?q=${encodeURIComponent(searchQuery)}`);
            setIsSearchOpen(false);
            setSearchQuery('');
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Store', path: '/store' },
        { name: 'Solutions', path: '/solutions' },
        { name: 'Support', path: '/support' },
    ];

    return (
        <header className="main-header fixed top-0 w-full z-50">
            <div className="container header-content">
                <Link to="/" className="brand-link" onClick={() => setIsMenuOpen(false)}>
                    <div className="brand-icon">
                        <Cpu size={24} />
                    </div>
                    <span className="brand-text">
                        Hardvanta <span className="text-primary">Tech</span>
                    </span>
                </Link>

                <nav className="main-nav">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                <div className="header-actions">
                    <button
                        onClick={toggleTheme}
                        className="icon-btn theme-toggle"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun size={22} /> : <Moon size={22} />}
                    </button>

                    <div className="search-container">
                        <AnimatePresence>
                            {isSearchOpen && (
                                <motion.form
                                    initial={{ width: 0, opacity: 0 }}
                                    animate={{ width: 200, opacity: 1 }}
                                    exit={{ width: 0, opacity: 0 }}
                                    onSubmit={handleSearchSubmit}
                                    style={{ overflow: 'hidden', display: 'flex', alignItems: 'center' }}
                                >
                                    <input
                                        autoFocus
                                        type="text"
                                        placeholder="Search..."
                                        className="search-input"
                                        style={{ height: '36px', width: '100%', marginBottom: 0, paddingLeft: '15px' }}
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </motion.form>
                            )}
                        </AnimatePresence>
                        <button
                            className="icon-btn"
                            onClick={() => setIsSearchOpen(!isSearchOpen)}
                        >
                            {isSearchOpen ? <X size={22} /> : <Search size={22} />}
                        </button>
                    </div>

                    <Link to="/cart" className="cart-trigger">
                        <ShoppingCart size={24} />
                        {itemCount > 0 && (
                            <span className="cart-badge">
                                {itemCount}
                            </span>
                        )}
                    </Link>

                    <button
                        className="mobile-menu-btn"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="mobile-overlay"
                    >
                        <div className="container">
                            <nav className="mobile-nav">
                                {navLinks.map((link, i) => (
                                    <motion.div
                                        key={link.path}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.1 }}
                                    >
                                        <NavLink
                                            to={link.path}
                                            className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
                                            onClick={() => setIsMenuOpen(false)}
                                        >
                                            {link.name}
                                        </NavLink>
                                    </motion.div>
                                ))}
                            </nav>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
};

export default Header;
