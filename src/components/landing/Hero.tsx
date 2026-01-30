import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Globe3D from './Globe3D';
import './Hero.css';

const Hero = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { y: 30, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.6,
                ease: [0.25, 0.1, 0.25, 1],
            },
        },
    };

    const globeVariants = {
        hidden: { scale: 0.8, opacity: 0 },
        visible: {
            scale: 1,
            opacity: 1,
            transition: {
                duration: 1,
                ease: [0.25, 0.1, 0.25, 1],
                delay: 0.5,
            },
        },
    };

    const stats = [
        { value: '5.2M+', label: 'Tonnes CO₂ Verified' },
        { value: '5', label: 'Active Projects' },
        { value: '247', label: 'IoT Sensors' },
        { value: '40%', label: 'Community Share' },
    ];

    return (
        <section className="hero">
            <div className="hero__background">
                <div className="hero__grid-pattern"></div>
                <div className="hero__glow hero__glow--1"></div>
                <div className="hero__glow hero__glow--2"></div>
            </div>

            <div className="container hero__container">
                <motion.div
                    className="hero__content"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.div variants={itemVariants} className="hero__badge">
                        <span className="badge">
                            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                                <circle cx="12" cy="12" r="10" />
                            </svg>
                            Kenya's Carbon Verification Platform
                        </span>
                    </motion.div>

                    <motion.h1 variants={itemVariants} className="hero__title">
                        The End of{' '}
                        <span className="gradient-text">"Phantom Credits"</span>
                    </motion.h1>

                    <motion.p variants={itemVariants} className="hero__subtitle">
                        VunaVerify is Africa's first closed-loop carbon verification system.
                        We combine satellite monitoring, IoT ground sensors, and AI analytics
                        to restore integrity to the voluntary carbon market.
                    </motion.p>

                    <motion.div variants={itemVariants} className="hero__cta">
                        <Link to="/dashboard" className="btn btn-primary btn-lg">
                            Explore Dashboard
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M5 12h14M12 5l7 7-7 7" />
                            </svg>
                        </Link>
                        <Link to="/consultancy" className="btn btn-secondary btn-lg">
                            Partner With Us
                        </Link>
                    </motion.div>

                    <motion.div variants={itemVariants} className="hero__stats">
                        {stats.map((stat, index) => (
                            <div key={index} className="hero__stat">
                                <span className="hero__stat-value">{stat.value}</span>
                                <span className="hero__stat-label">{stat.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero__visual"
                    variants={globeVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <Globe3D />
                </motion.div>
            </div>

            <motion.div
                className="hero__scroll-indicator"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.5 }}
            >
                <span>Scroll to explore</span>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
            </motion.div>
        </section>
    );
};

export default Hero;
