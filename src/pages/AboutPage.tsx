import './AboutPage.css';

const AboutPage = () => {
    const team = [
        {
            name: 'Dr. Amina Ochieng',
            role: 'Founder & CEO',
            bio: 'Former climate scientist at KEFRI with 15 years of experience in forest carbon monitoring.',
            avatar: 'AO',
        },
        {
            name: 'James Mwangi',
            role: 'CTO',
            bio: 'Ex-Safaricom engineer specializing in IoT networks and remote sensing technologies.',
            avatar: 'JM',
        },
        {
            name: 'Dr. Sarah Wanjiku',
            role: 'Chief Science Officer',
            bio: 'PhD in Remote Sensing from MIT. Expert in solar-induced fluorescence analysis.',
            avatar: 'SW',
        },
        {
            name: 'Peter Kimani',
            role: 'Head of Community Relations',
            bio: '20 years working with Maasai conservancies on sustainable land management.',
            avatar: 'PK',
        },
        {
            name: 'Grace Njeri',
            role: 'Head of Regulatory Affairs',
            bio: 'Former NEMA official with expertise in Kenya\'s Climate Change Act 2024.',
            avatar: 'GN',
        },
        {
            name: 'David Omondi',
            role: 'Lead Data Scientist',
            bio: 'Machine learning expert with focus on environmental monitoring systems.',
            avatar: 'DO',
        },
    ];

    const milestones = [
        { year: '2022', title: 'Founded', description: 'VunaVerify established in Nairobi' },
        { year: '2023', title: 'First Deployment', description: 'IoT sensor network deployed at Kasigau Corridor' },
        { year: '2024', title: 'AI Engine Launch', description: 'Three-tiered verification system goes live' },
        { year: '2024', title: 'Regulatory Recognition', description: 'Approved as digital auditor under Section 16(d)' },
        { year: '2025', title: 'Scale Up', description: 'Expanding to 5 major carbon projects across Kenya' },
    ];

    return (
        <div className="about-page">
            {/* Hero Section */}
            <section className="about-hero">
                <div className="container">
                    <span className="badge">About Us</span>
                    <h1>Building Trust in <span className="gradient-text">Africa's Carbon Future</span></h1>
                    <p className="about-hero__subtitle">
                        We are scientists, engineers, and community advocates on a mission to
                        restore integrity to the carbon markets and ensure Africa benefits from
                        the green economy.
                    </p>
                </div>
                <div className="about-hero__glow"></div>
            </section>

            {/* Mission Section */}
            <section className="about-mission section" id="mission">
                <div className="container">
                    <div className="about-mission__grid">
                        <div className="about-mission__content">
                            <span className="badge">Our Mission</span>
                            <h2>Why We Exist</h2>
                            <p className="about-mission__lead">
                                The voluntary carbon market has an integrity crisis. Up to <strong>90% of
                                    rainforest offsets</strong> have been classified as ineffective or fraudulent.
                            </p>
                            <p>
                                Traditional verification relies on NDVI (Normalized Difference Vegetation Index),
                                which measures "greenness" but cannot distinguish between a stressed, dying forest
                                and a healthy, carbon-absorbing one. This has enabled "phantom credits" —
                                certificates for carbon that was never actually sequestered.
                            </p>
                            <p>
                                VunaVerify was founded to solve this. We built the first closed-loop verification
                                system that measures actual photosynthetic activity using Solar-Induced
                                Fluorescence (SIF), validated by ground-based IoT sensors and cross-referenced
                                with AI analytics.
                            </p>
                            <p>
                                Our goal: ensure that every carbon credit traded represents real, measurable,
                                and verified carbon sequestration — and that the communities protecting these
                                forests receive their fair share of the benefits.
                            </p>
                        </div>

                        <div className="about-mission__visual">
                            <div className="about-mission__card">
                                <div className="about-mission__card-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                    </svg>
                                </div>
                                <h3>Our Promise</h3>
                                <ul>
                                    <li>Physics-backed verification, not proxies</li>
                                    <li>Continuous monitoring, not annual audits</li>
                                    <li>Community benefit-sharing compliance</li>
                                    <li>Transparent, auditable data trails</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Science Section */}
            <section className="about-science section">
                <div className="container">
                    <div className="section-header">
                        <span className="badge badge-blue">The Science</span>
                        <h2>How We Measure <span className="gradient-text">Real Carbon</span></h2>
                        <p>Understanding the technology that powers our verification engine</p>
                    </div>

                    <div className="about-science__grid">
                        <div className="about-science__card">
                            <div className="about-science__card-header">
                                <span className="about-science__card-number">01</span>
                                <h3>Solar-Induced Fluorescence (SIF)</h3>
                            </div>
                            <p>
                                Unlike NDVI which measures light reflection (greenness), SIF detects the
                                faint glow emitted by chlorophyll during photosynthesis. This directly
                                measures whether a plant is actively converting CO2 — the true indicator
                                of carbon sequestration.
                            </p>
                        </div>

                        <div className="about-science__card">
                            <div className="about-science__card-header">
                                <span className="about-science__card-number">02</span>
                                <h3>Ground Truth Validation</h3>
                            </div>
                            <p>
                                Our network of IoT sensors measures soil carbon flux, canopy density,
                                and microclimate conditions. This ground-level data validates satellite
                                observations and catches anomalies that orbital sensors might miss.
                            </p>
                        </div>

                        <div className="about-science__card">
                            <div className="about-science__card-header">
                                <span className="about-science__card-number">03</span>
                                <h3>AI Cross-Validation</h3>
                            </div>
                            <p>
                                Machine learning models analyze patterns across multiple data streams,
                                detecting inconsistencies that could indicate stressed vegetation,
                                sensor errors, or potential fraud. Every verification includes a
                                confidence score.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="about-team section" id="team">
                <div className="container">
                    <div className="section-header">
                        <span className="badge">Our Team</span>
                        <h2>The People Behind <span className="gradient-text">VunaVerify</span></h2>
                        <p>Scientists, engineers, and advocates united by a common mission</p>
                    </div>

                    <div className="about-team__grid">
                        {team.map((member, index) => (
                            <div key={index} className="about-team__card">
                                <div className="about-team__avatar">
                                    {member.avatar}
                                </div>
                                <h4 className="about-team__name">{member.name}</h4>
                                <span className="about-team__role">{member.role}</span>
                                <p className="about-team__bio">{member.bio}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="about-timeline section">
                <div className="container">
                    <div className="section-header">
                        <span className="badge">Our Journey</span>
                        <h2>Milestones</h2>
                    </div>

                    <div className="about-timeline__track">
                        {milestones.map((milestone, index) => (
                            <div key={index} className="about-timeline__item">
                                <div className="about-timeline__marker">
                                    <span className="about-timeline__year">{milestone.year}</span>
                                </div>
                                <div className="about-timeline__content">
                                    <h4>{milestone.title}</h4>
                                    <p>{milestone.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Partners Section */}
            <section className="about-partners section">
                <div className="container">
                    <div className="section-header">
                        <span className="badge">Partnerships</span>
                        <h2>Working With Global Leaders</h2>
                        <p>Aligned with international standards and supported by industry leaders</p>
                    </div>

                    <div className="about-partners__grid">
                        <div className="about-partners__card">
                            <span>Verra VCS</span>
                            <p>Verified Carbon Standard certification</p>
                        </div>
                        <div className="about-partners__card">
                            <span>CCB</span>
                            <p>Climate, Community & Biodiversity</p>
                        </div>
                        <div className="about-partners__card">
                            <span>ICVCM</span>
                            <p>Core Carbon Principles alignment</p>
                        </div>
                        <div className="about-partners__card">
                            <span>NASA</span>
                            <p>Satellite data partnership</p>
                        </div>
                        <div className="about-partners__card">
                            <span>ESA</span>
                            <p>FLEX mission readiness</p>
                        </div>
                        <div className="about-partners__card">
                            <span>NEMA</span>
                            <p>Regulatory compliance</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-cta section">
                <div className="container">
                    <div className="about-cta__content">
                        <h2>Join the High-Integrity Carbon Revolution</h2>
                        <p>
                            Whether you're a project developer, corporate buyer, or community leader,
                            we're here to help you navigate the carbon markets with confidence.
                        </p>
                        <div className="about-cta__actions">
                            <a href="/consultancy" className="btn btn-primary btn-lg">
                                Explore Our Services
                            </a>
                            <a href="/projects" className="btn btn-secondary btn-lg">
                                View Projects
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutPage;
