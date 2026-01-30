import './VerificationPage.css';

const VerificationPage = () => {
    const tiers = [
        {
            number: 1,
            title: 'Satellite Data',
            subtitle: 'NASA & ESA Imagery',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            features: [
                'High-resolution multispectral imagery',
                'Solar-Induced Fluorescence (SIF) analysis',
                'NDVI comparative baselines',
                'Temporal change detection',
                'Cloud-free composite generation',
            ],
            metrics: [
                { label: 'Resolution', value: '10m' },
                { label: 'Revisit Rate', value: '5 days' },
                { label: 'Coverage', value: '100%' },
            ],
            status: 'active',
        },
        {
            number: 2,
            title: 'Ground IoT Sensors',
            subtitle: 'Real-Time Field Data',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
            ),
            features: [
                'Soil carbon flux measurement',
                'Microclimate monitoring',
                'Canopy density sensors',
                'Real-time data streaming',
                'Community guardian maintenance',
            ],
            metrics: [
                { label: 'Sensors', value: '247' },
                { label: 'Uptime', value: '98%' },
                { label: 'Frequency', value: '15min' },
            ],
            status: 'active',
        },
        {
            number: 3,
            title: 'AI Analytics',
            subtitle: 'Machine Learning Validation',
            icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            ),
            features: [
                'Cross-validation of satellite & IoT data',
                'Anomaly detection algorithms',
                'Confidence scoring',
                'Automated verification reports',
                'Predictive carbon modeling',
            ],
            metrics: [
                { label: 'Accuracy', value: '99.2%' },
                { label: 'Models', value: '12' },
                { label: 'Updates', value: 'Hourly' },
            ],
            status: 'active',
        },
    ];

    const verificationSteps = [
        { step: 1, title: 'Data Collection', description: 'Satellite imagery and IoT data gathered' },
        { step: 2, title: 'Pre-processing', description: 'Noise removal and calibration' },
        { step: 3, title: 'Analysis', description: 'AI models analyze photosynthetic activity' },
        { step: 4, title: 'Validation', description: 'Cross-reference with ground truth' },
        { step: 5, title: 'Certification', description: 'Credit issuance with proof-of-work' },
    ];

    return (
        <div className="verification-page">
            {/* Hero Section */}
            <section className="verification-hero">
                <div className="container">
                    <span className="badge">Verification Engine</span>
                    <h1>Three-Tiered <span className="gradient-text">Verification System</span></h1>
                    <p className="verification-hero__subtitle">
                        The world's first closed-loop carbon verification platform combining
                        satellite imagery, ground-based IoT sensors, and AI-powered analytics.
                    </p>
                </div>
                <div className="verification-hero__glow"></div>
            </section>

            {/* Tiers Section */}
            <section className="verification-tiers section">
                <div className="container">
                    <div className="verification-tiers__grid">
                        {tiers.map((tier) => (
                            <div key={tier.number} className="verification-tier">
                                <div className="verification-tier__header">
                                    <div className="verification-tier__number">
                                        <span>{tier.number}</span>
                                    </div>
                                    <div className="verification-tier__icon">
                                        {tier.icon}
                                    </div>
                                    <div className="verification-tier__status">
                                        <span className="verification-tier__status-dot"></span>
                                        Active
                                    </div>
                                </div>

                                <h3 className="verification-tier__title">{tier.title}</h3>
                                <p className="verification-tier__subtitle">{tier.subtitle}</p>

                                <ul className="verification-tier__features">
                                    {tier.features.map((feature, index) => (
                                        <li key={index}>
                                            <svg viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>

                                <div className="verification-tier__metrics">
                                    {tier.metrics.map((metric, index) => (
                                        <div key={index} className="verification-tier__metric">
                                            <span className="verification-tier__metric-value">{metric.value}</span>
                                            <span className="verification-tier__metric-label">{metric.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Flow Diagram Section */}
            <section className="verification-flow section">
                <div className="container">
                    <div className="section-header">
                        <span className="badge">Verification Pipeline</span>
                        <h2>From Data to <span className="gradient-text">Certified Credits</span></h2>
                        <p>Our automated pipeline ensures continuous verification with minimal human intervention.</p>
                    </div>

                    <div className="verification-flow__steps">
                        {verificationSteps.map((step, index) => (
                            <div key={step.step} className="verification-flow__step">
                                <div className="verification-flow__step-number">{step.step}</div>
                                <div className="verification-flow__step-content">
                                    <h4>{step.title}</h4>
                                    <p>{step.description}</p>
                                </div>
                                {index < verificationSteps.length - 1 && (
                                    <div className="verification-flow__connector">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Live Demo Section */}
            <section className="verification-demo section">
                <div className="container">
                    <div className="verification-demo__grid">
                        <div className="verification-demo__content">
                            <span className="badge badge-blue">Live Demo</span>
                            <h2>See Verification in Action</h2>
                            <p>
                                Watch our three-tiered engine validate carbon sequestration in real-time.
                                The demo shows actual data from our Kasigau Corridor project.
                            </p>
                            <ul className="verification-demo__features">
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                    Visual satellite data overlay
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    Real-time sensor readings
                                </li>
                                <li>
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                    </svg>
                                    AI confidence scoring
                                </li>
                            </ul>
                            <button className="btn btn-primary btn-lg">
                                Launch Demo
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                                    <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </button>
                        </div>

                        <div className="verification-demo__visual">
                            <div className="verification-demo__screen">
                                <div className="verification-demo__screen-header">
                                    <span></span>
                                    <span></span>
                                    <span></span>
                                </div>
                                <div className="verification-demo__screen-content">
                                    <div className="verification-demo__placeholder">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                                            <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                        <span>Click to view demo</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default VerificationPage;
