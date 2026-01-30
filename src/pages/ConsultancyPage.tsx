import { useState } from 'react';
import './ConsultancyPage.css';

type ClientType = 'farmers' | 'communities' | 'developers' | 'corporate' | 'government' | 'financial';

const ConsultancyPage = () => {
    const [activeClient, setActiveClient] = useState<ClientType>('farmers');

    const clientTypes = [
        {
            id: 'farmers' as ClientType,
            title: 'Farmers',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M9 8h1M9 12h1M9 16h1M5 21V8a2 2 0 012-2h10a2 2 0 012 2v13M3 21v-4a2 2 0 012-2h2M19 21v-4a2 2 0 012-2h2" />
                </svg>
            ),
        },
        {
            id: 'communities' as ClientType,
            title: 'Communities',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
        },
        {
            id: 'developers' as ClientType,
            title: 'Developers',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
        },
        {
            id: 'corporate' as ClientType,
            title: 'Corporate',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
        },
        {
            id: 'government' as ClientType,
            title: 'Government',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" />
                </svg>
            ),
        },
        {
            id: 'financial' as ClientType,
            title: 'Financial',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
        },
    ];

    const services = {
        farmers: {
            title: 'Consultancy for Farmers',
            subtitle: 'Sustainable Agriculture & Carbon Wealth',
            description: 'We support smallholder farmers in adopting climate-smart agricultural practices that increase productivity while generating credible carbon revenue.',
            offerings: [
                {
                    title: 'Climate-Smart Practice Adoption',
                    description: 'Technical guidance on agroforestry, conservation agriculture, and Sustainable Agricultural Land Management (SALM) to enhance soil carbon sequestration and shade cover.',
                    icon: '🌱',
                },
                {
                    title: 'Aggregation & Market Access',
                    description: 'Advisory on aggregation models that pool smallholder plots into scalable programs, reducing certification costs and enabling access to the voluntary carbon market.',
                    icon: '🤝',
                },
                {
                    title: 'Yield & Climate Resilience Optimization',
                    description: 'Evidence-based practices that can improve yields by up to 20%, strengthen resilience to climate shocks, and enhance long-term soil health and food security.',
                    icon: '📈',
                },
                {
                    title: 'Precision Technology Integration',
                    description: 'Use of satellite imagery and remote-sensing tools to monitor biomass growth and soil health, enabling accurate and low-cost verification of farmer contributions.',
                    icon: '🛰️',
                },
            ],
        },
        communities: {
            title: 'Consultancy for Local Communities',
            subtitle: 'Equity, Ownership & Guardian Empowerment',
            description: 'We ensure communities move from passive participants to primary beneficiaries of the carbon economy.',
            offerings: [
                {
                    title: 'Benefit-Sharing Compliance',
                    description: 'Advisory on implementing Community Development Agreements (CDAs) to ensure communities receive the legally mandated benefit shares under the Climate Change Act 2024.',
                    icon: '⚖️',
                },
                {
                    title: 'Sensor Guardian Programs',
                    description: 'Training local community members to manage and protect ground-level IoT monitoring infrastructure, creating jobs while ensuring long-term data integrity.',
                    icon: '👥',
                },
                {
                    title: 'Legal Empowerment & FPIC',
                    description: 'Facilitation and documentation of Free, Prior, and Informed Consent (FPIC) to protect community rights and ensure transparency in long-term carbon agreements.',
                    icon: '📜',
                },
            ],
        },
        developers: {
            title: 'Consultancy for Project Developers',
            subtitle: 'Unlocking the High-Integrity Premium',
            description: 'We help new and existing developers differentiate their projects with verifiable, high-confidence emissions reductions.',
            offerings: [
                {
                    title: 'Dynamic Baseline Design',
                    description: 'Replacement of static, inflated baselines with dynamic, data-driven models that demonstrate true additionality and eliminate phantom credit risk.',
                    icon: '📊',
                },
                {
                    title: 'Automated Verification Cycles',
                    description: 'Transition from slow, costly annual audits to continuous monitoring, significantly accelerating credit issuance.',
                    icon: '⚡',
                },
                {
                    title: 'Methodology Transitioning',
                    description: 'Guidance on upgrading projects to high-integrity standards such as Verra VM0048 and the ICVCM Core Carbon Principles (CCPs) to command premium pricing.',
                    icon: '🎯',
                },
            ],
        },
        corporate: {
            title: 'Consultancy for Corporate Buyers & Tech Companies',
            subtitle: 'Risk Mitigation & Real-Time ESG Intelligence',
            description: 'We provide the trust infrastructure required for corporates to meet Net Zero commitments without greenwashing risk.',
            offerings: [
                {
                    title: 'Physics-Backed Measurement',
                    description: 'Verification based on actual photosynthetic activity and carbon flux—not just visual greenness—delivering unmatched scientific rigor.',
                    icon: '🔬',
                },
                {
                    title: 'High-Integrity Credit Sourcing',
                    description: 'Advisory on procurement of removal credits and CCP-labelled credits with verified long-term climate benefits.',
                    icon: '✅',
                },
                {
                    title: 'Live Risk & Impact Dashboards',
                    description: 'Real-time ESG dashboards that replace static reports, enabling transparency and early identification of underperforming credits.',
                    icon: '📱',
                },
            ],
        },
        government: {
            title: 'Consultancy for Government & Regulators (NEMA)',
            subtitle: 'Compliance, Oversight & National Readiness',
            description: 'We support regulators with the technical infrastructure required to oversee carbon markets at a national level.',
            offerings: [
                {
                    title: 'National Carbon Registry Support',
                    description: 'Digital tools to track, verify, and report emissions reductions for Nationally Determined Contributions (NDCs) under the Paris Agreement.',
                    icon: '🏛️',
                },
                {
                    title: 'Automated Market Oversight',
                    description: 'Continuous monitoring of registered projects and verification of mandatory benefit-sharing remittances to communities.',
                    icon: '👁️',
                },
                {
                    title: 'Article 6 Framework Development',
                    description: 'Technical advisory for Article 6.2 and 6.4 participation, including safeguards against double-counting through corresponding adjustments.',
                    icon: '🌍',
                },
            ],
        },
        financial: {
            title: 'Consultancy for Financial Institutions & Investors',
            subtitle: 'De-Risking Carbon Assets',
            description: 'We transform high-risk carbon credits into bankable, physics-verified climate assets.',
            offerings: [
                {
                    title: 'Technical Due Diligence',
                    description: 'Independent data analytics to assess project quality, market risk, and portfolio exposure before capital deployment.',
                    icon: '🔍',
                },
                {
                    title: 'Innovative Financial Structures',
                    description: 'Advisory on risk-mitigation instruments such as forward purchase agreements (FPAs), buffer pools, and political risk insurance.',
                    icon: '💼',
                },
                {
                    title: 'Liquidity & Valuation Analytics',
                    description: 'Data-driven valuation of carbon revenue streams to support lending, underwriting, and investment decisions.',
                    icon: '💰',
                },
            ],
        },
    };

    const currentService = services[activeClient];

    return (
        <div className="consultancy-page">
            {/* Hero Section */}
            <section className="consultancy-hero">
                <div className="container">
                    <span className="badge">Consultancy Services</span>
                    <h1>High-Integrity <span className="gradient-text">Carbon Consulting</span></h1>
                    <p className="consultancy-hero__subtitle">
                        Data-Driven Measurement. Trusted Verification. Real Impact.
                    </p>
                    <p className="consultancy-hero__description">
                        We are a climate-tech consulting firm helping organizations measure, verify,
                        and improve their environmental impact using real-time data, IoT field monitoring,
                        and advanced analytics.
                    </p>
                </div>
                <div className="consultancy-hero__glow"></div>
            </section>

            {/* Client Type Selector */}
            <section className="consultancy-clients">
                <div className="container">
                    <h2 className="consultancy-clients__title">Who We Serve</h2>
                    <p className="consultancy-clients__subtitle">
                        Select your organization type to explore our tailored services
                    </p>

                    <div className="consultancy-clients__grid">
                        {clientTypes.map((client) => (
                            <button
                                key={client.id}
                                className={`consultancy-client ${activeClient === client.id ? 'consultancy-client--active' : ''}`}
                                onClick={() => setActiveClient(client.id)}
                            >
                                <div className="consultancy-client__icon">
                                    {client.icon}
                                </div>
                                <span className="consultancy-client__title">{client.title}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="consultancy-services section">
                <div className="container">
                    <div className="consultancy-services__header">
                        <h2>{currentService.title}</h2>
                        <p className="consultancy-services__subtitle">{currentService.subtitle}</p>
                        <p className="consultancy-services__description">{currentService.description}</p>
                    </div>

                    <div className="consultancy-services__grid">
                        {currentService.offerings.map((offering, index) => (
                            <div key={index} className="consultancy-service-card">
                                <span className="consultancy-service-card__emoji">{offering.icon}</span>
                                <h3 className="consultancy-service-card__title">{offering.title}</h3>
                                <p className="consultancy-service-card__description">{offering.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="consultancy-cta section">
                <div className="container">
                    <div className="consultancy-cta__content">
                        <h2>Ready to Start Your Carbon Journey?</h2>
                        <p>
                            Let's discuss how VunaVerify can help you achieve your carbon goals
                            with high-integrity verification and expert guidance.
                        </p>
                        <div className="consultancy-cta__actions">
                            <a href="mailto:contact@vunaverify.com" className="btn btn-primary btn-lg">
                                Schedule a Consultation
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>
                            <a href="/about" className="btn btn-secondary btn-lg">
                                Learn More About Us
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ConsultancyPage;
