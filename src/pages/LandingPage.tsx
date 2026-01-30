import Hero from '../components/landing/Hero';
import WhoWeAre from '../components/landing/WhoWeAre';
import OurImpact from '../components/landing/OurImpact';
import { AnimatedSection, StaggerContainer, StaggerItem } from '../components/common/AnimatedSection';
import './LandingPage.css';

const LandingPage = () => {
    return (
        <div className="landing-page">
            <Hero />
            <WhoWeAre />
            <OurImpact />

            {/* Features Preview Section */}
            <section className="features-preview section">
                <div className="container">
                    <AnimatedSection className="section-header">
                        <span className="badge">Platform Features</span>
                        <h2>Everything You Need for <span className="gradient-text">Carbon Integrity</span></h2>
                        <p>
                            A comprehensive suite of tools for monitoring, verification, and reporting.
                        </p>
                    </AnimatedSection>

                    <StaggerContainer className="features-preview__grid" staggerDelay={0.15}>
                        <StaggerItem>
                            <a href="/dashboard" className="features-preview__card features-preview__card--large">
                                <div className="features-preview__card-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                                    </svg>
                                </div>
                                <h3>Dashboard</h3>
                                <p>Real-time forest monitoring, carbon flux visualization, and compliance tracking in one place.</p>
                                <span className="features-preview__card-link">
                                    Explore Dashboard
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </a>
                        </StaggerItem>

                        <StaggerItem>
                            <a href="/verification" className="features-preview__card">
                                <div className="features-preview__card-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <h3>Verification Engine</h3>
                                <p>Three-tiered validation with satellite, IoT, and AI analytics.</p>
                                <span className="features-preview__card-link">
                                    Learn More
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </a>
                        </StaggerItem>

                        <StaggerItem>
                            <a href="/projects" className="features-preview__card">
                                <div className="features-preview__card-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                <h3>Projects Portfolio</h3>
                                <p>Explore verified carbon projects across Kenya.</p>
                                <span className="features-preview__card-link">
                                    View Projects
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </a>
                        </StaggerItem>

                        <StaggerItem>
                            <a href="/consultancy" className="features-preview__card">
                                <div className="features-preview__card-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <h3>Consultancy Services</h3>
                                <p>Expert guidance for all carbon market stakeholders.</p>
                                <span className="features-preview__card-link">
                                    Our Services
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </a>
                        </StaggerItem>
                    </StaggerContainer>
                </div>
            </section>

            {/* Partners Section */}
            <section className="partners section">
                <div className="container">
                    <AnimatedSection delay={0.2}>
                        <p className="partners__label">Trusted by industry leaders and aligned with global standards</p>
                    </AnimatedSection>
                    <StaggerContainer className="partners__logos" staggerDelay={0.1}>
                        <StaggerItem>
                            <div className="partners__logo">
                                <span>Verra</span>
                            </div>
                        </StaggerItem>
                        <StaggerItem>
                            <div className="partners__logo">
                                <span>VCS</span>
                            </div>
                        </StaggerItem>
                        <StaggerItem>
                            <div className="partners__logo">
                                <span>CCB</span>
                            </div>
                        </StaggerItem>
                        <StaggerItem>
                            <div className="partners__logo">
                                <span>ICVCM</span>
                            </div>
                        </StaggerItem>
                        <StaggerItem>
                            <div className="partners__logo">
                                <span>NASA</span>
                            </div>
                        </StaggerItem>
                        <StaggerItem>
                            <div className="partners__logo">
                                <span>ESA</span>
                            </div>
                        </StaggerItem>
                    </StaggerContainer>
                </div>
            </section>
        </div>
    );
};

export default LandingPage;
