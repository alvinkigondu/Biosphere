import './WhoWeAre.css';

const WhoWeAre = () => {
    return (
        <section className="who-we-are section">
            <div className="container">
                <div className="who-we-are__grid">
                    <div className="who-we-are__content">
                        <span className="badge">Our Mission</span>
                        <h2 className="who-we-are__title">
                            The End of <span className="gradient-text">"Phantom Credits"</span>
                        </h2>
                        <p className="who-we-are__lead">
                            We are VunaVerify, a solution born from the urgent need to solve the
                            <strong> integrity crisis</strong> in the Voluntary Carbon Market (VCM).
                        </p>
                        <p className="who-we-are__text">
                            Currently, up to <strong>90% of rainforest offsets</strong> are labeled as "junk"
                            because they rely on outdated proxies like NDVI (greenness) that cannot distinguish
                            between a stressed forest and a healthy, carbon-absorbing one.
                        </p>
                        <p className="who-we-are__text">
                            We are a team of scientists and engineers deploying the region's first
                            <strong> closed-loop verification system</strong>. By shifting the standard from
                            simple vegetation cover to active photosynthetic measurement, we bridge the gap
                            between African project developers and global buyers demanding high-integrity
                            removal credits.
                        </p>

                        <div className="who-we-are__features">
                            <div className="who-we-are__feature">
                                <div className="who-we-are__feature-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M12 6v6l4 2" />
                                    </svg>
                                </div>
                                <div>
                                    <h4>Real-Time Monitoring</h4>
                                    <p>Continuous satellite and IoT data streams</p>
                                </div>
                            </div>
                            <div className="who-we-are__feature">
                                <div className="who-we-are__feature-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                    </svg>
                                </div>
                                <div>
                                    <h4>Physics-Backed</h4>
                                    <p>Solar-induced fluorescence, not just greenness</p>
                                </div>
                            </div>
                            <div className="who-we-are__feature">
                                <div className="who-we-are__feature-icon">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                        <circle cx="9" cy="7" r="4" />
                                        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                    </svg>
                                </div>
                                <div>
                                    <h4>Community First</h4>
                                    <p>40% benefit sharing to local communities</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="who-we-are__visual">
                        <div className="who-we-are__comparison">
                            <div className="who-we-are__comparison-card who-we-are__comparison-card--old">
                                <div className="who-we-are__comparison-header">
                                    <span className="badge badge-warning">Traditional</span>
                                    <h5>NDVI (Greenness Index)</h5>
                                </div>
                                <div className="who-we-are__comparison-body">
                                    <ul>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M18.364 5.636a1 1 0 0 1 0 1.414L7.414 18H13a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1v-8a1 1 0 1 1 2 0v5.586l10.95-10.95a1 1 0 0 1 1.414 0z" />
                                            </svg>
                                            Measures color, not function
                                        </li>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M18.364 5.636a1 1 0 0 1 0 1.414L7.414 18H13a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1v-8a1 1 0 1 1 2 0v5.586l10.95-10.95a1 1 0 0 1 1.414 0z" />
                                            </svg>
                                            Cannot detect stressed forests
                                        </li>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M18.364 5.636a1 1 0 0 1 0 1.414L7.414 18H13a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1v-8a1 1 0 1 1 2 0v5.586l10.95-10.95a1 1 0 0 1 1.414 0z" />
                                            </svg>
                                            Enables phantom credits
                                        </li>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M18.364 5.636a1 1 0 0 1 0 1.414L7.414 18H13a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1v-8a1 1 0 1 1 2 0v5.586l10.95-10.95a1 1 0 0 1 1.414 0z" />
                                            </svg>
                                            Annual verification cycles
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="who-we-are__comparison-arrow">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </div>

                            <div className="who-we-are__comparison-card who-we-are__comparison-card--new">
                                <div className="who-we-are__comparison-header">
                                    <span className="badge">VunaVerify</span>
                                    <h5>SIF (Solar-Induced Fluorescence)</h5>
                                </div>
                                <div className="who-we-are__comparison-body">
                                    <ul>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Measures actual photosynthesis
                                        </li>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Detects forest health in real-time
                                        </li>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            High-integrity credits only
                                        </li>
                                        <li>
                                            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            Continuous verification
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default WhoWeAre;
