import { useState } from 'react';
import './OurImpact.css';

type ImpactTab = 'kenya' | 'global';

const OurImpact = () => {
    const [activeTab, setActiveTab] = useState<ImpactTab>('kenya');

    const kenyaImpact = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
            title: 'Regulatory Compliance',
            description: 'Precise data required by the Climate Change (Carbon Markets) Regulations 2024. We act as the independent digital auditor required by Section 16(d).',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            ),
            title: 'Community Wealth',
            description: 'By validating high-quality credits, we unlock premium pricing. This maximizes the 40% profit share mandated for local communities.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
                </svg>
            ),
            title: 'Sovereignty',
            description: 'Transitioning Kenya from a supplier of "junk credits" to a global hub for premium, high-integrity carbon assets.',
        },
    ];

    const globalImpact = [
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
            ),
            title: 'Solving the Liquidity Crunch',
            description: 'The global market is stalled by lack of trust. We provide verified supply needed to restore liquidity to the Voluntary Carbon Market.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            title: 'The AI Paradox Solution',
            description: 'Tech giants with massive energy demands seek high-integrity removal credits. VunaVerify closes this data gap for the world\'s largest emitters.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Maximizing Community Revenue',
            description: 'Certifying "Premium Credits" raises price per credit from ~$5 to $30, quadrupling revenue shared with local communities.',
        },
        {
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            title: 'Future-Proofing',
            description: 'Positioning Kenya as the first African nation ready to operationalize ESA FLEX mission data on Day 1.',
        },
    ];

    const stats = [
        { value: '$5→$30', label: 'Credit Price Increase', suffix: '' },
        { value: '40', label: 'Community Share', suffix: '%' },
        { value: '90', label: 'Junk Credits Eliminated', suffix: '%' },
        { value: '24/7', label: 'Continuous Monitoring', suffix: '' },
    ];

    return (
        <section className="our-impact section">
            <div className="container">
                <div className="section-header">
                    <span className="badge">Our Impact</span>
                    <h2>Unlocking Value for <span className="gradient-text">Kenya and the World</span></h2>
                    <p>
                        Transforming carbon markets through physics-backed verification,
                        creating shared value for communities and the planet.
                    </p>
                </div>

                {/* Stats Bar */}
                <div className="our-impact__stats">
                    {stats.map((stat, index) => (
                        <div key={index} className="our-impact__stat">
                            <span className="our-impact__stat-value">
                                {stat.value}<span>{stat.suffix}</span>
                            </span>
                            <span className="our-impact__stat-label">{stat.label}</span>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                <div className="our-impact__tabs">
                    <button
                        className={`our-impact__tab ${activeTab === 'kenya' ? 'our-impact__tab--active' : ''}`}
                        onClick={() => setActiveTab('kenya')}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        Impact in Kenya
                    </button>
                    <button
                        className={`our-impact__tab ${activeTab === 'global' ? 'our-impact__tab--active' : ''}`}
                        onClick={() => setActiveTab('global')}
                    >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Impact Globally
                    </button>
                </div>

                {/* Content Grid */}
                <div className="our-impact__grid">
                    {(activeTab === 'kenya' ? kenyaImpact : globalImpact).map((item, index) => (
                        <div
                            key={index}
                            className="our-impact__card"
                            style={{ animationDelay: `${index * 0.1}s` }}
                        >
                            <div className="our-impact__card-icon">
                                {item.icon}
                            </div>
                            <h4 className="our-impact__card-title">{item.title}</h4>
                            <p className="our-impact__card-description">{item.description}</p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="our-impact__cta">
                    <p>Ready to join the high-integrity carbon revolution?</p>
                    <a href="/consultancy" className="btn btn-primary btn-lg">
                        Partner With Us
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default OurImpact;
