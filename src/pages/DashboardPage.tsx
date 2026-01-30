import { useState } from 'react';
import './DashboardPage.css';

const DashboardPage = () => {
    const [selectedTimeRange, setSelectedTimeRange] = useState('7d');

    const metrics = [
        {
            label: 'Total Carbon Verified',
            value: '5.2M',
            unit: 'tCO2e',
            change: '+12.5%',
            positive: true,
        },
        {
            label: 'Active Projects',
            value: '5',
            unit: 'projects',
            change: '+2',
            positive: true,
        },
        {
            label: 'Sensor Network',
            value: '247',
            unit: 'sensors',
            change: '98% online',
            positive: true,
        },
        {
            label: 'Compliance Score',
            value: '94',
            unit: '%',
            change: '+3%',
            positive: true,
        },
    ];

    const recentAlerts = [
        {
            type: 'warning',
            message: 'Sensor KSG-042 offline for 2 hours',
            time: '15 min ago',
            project: 'Kasigau Corridor',
        },
        {
            type: 'success',
            message: 'Monthly verification report generated',
            time: '1 hour ago',
            project: 'Chyulu Hills',
        },
        {
            type: 'info',
            message: 'New satellite imagery available',
            time: '3 hours ago',
            project: 'All Projects',
        },
    ];

    const complianceItems = [
        { name: 'FPIC Documentation', status: 'complete', progress: 100 },
        { name: 'ESIA Milestones', status: 'in-progress', progress: 75 },
        { name: 'Benefit Sharing Q4', status: 'pending', progress: 40 },
        { name: 'Annual Audit', status: 'complete', progress: 100 },
    ];

    return (
        <div className="dashboard-page">
            {/* Sidebar */}
            <aside className="dashboard__sidebar">
                <nav className="dashboard__nav">
                    <a href="#overview" className="dashboard__nav-item dashboard__nav-item--active">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                        </svg>
                        <span>Overview</span>
                    </a>
                    <a href="#forest" className="dashboard__nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                        </svg>
                        <span>Forest Monitoring</span>
                    </a>
                    <a href="#carbon" className="dashboard__nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                        <span>Carbon Tracking</span>
                    </a>
                    <a href="#compliance" className="dashboard__nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <span>Compliance</span>
                    </a>
                    <a href="#sensors" className="dashboard__nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                        </svg>
                        <span>IoT Sensors</span>
                    </a>
                    <a href="#reports" className="dashboard__nav-item">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>Reports</span>
                    </a>
                </nav>
            </aside>

            {/* Main Content */}
            <main className="dashboard__main">
                {/* Header */}
                <header className="dashboard__header">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Monitor your carbon projects in real-time</p>
                    </div>
                    <div className="dashboard__header-actions">
                        <div className="dashboard__time-selector">
                            {['24h', '7d', '30d', '1y'].map((range) => (
                                <button
                                    key={range}
                                    className={`dashboard__time-btn ${selectedTimeRange === range ? 'dashboard__time-btn--active' : ''}`}
                                    onClick={() => setSelectedTimeRange(range)}
                                >
                                    {range}
                                </button>
                            ))}
                        </div>
                        <button className="btn btn-primary">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                                <path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                            Export Report
                        </button>
                    </div>
                </header>

                {/* Metrics Grid */}
                <div className="dashboard__metrics">
                    {metrics.map((metric, index) => (
                        <div key={index} className="dashboard__metric-card">
                            <span className="dashboard__metric-label">{metric.label}</span>
                            <div className="dashboard__metric-value">
                                <span className="dashboard__metric-number">{metric.value}</span>
                                <span className="dashboard__metric-unit">{metric.unit}</span>
                            </div>
                            <span className={`dashboard__metric-change ${metric.positive ? 'positive' : 'negative'}`}>
                                {metric.change}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Main Grid */}
                <div className="dashboard__grid">
                    {/* Map Section */}
                    <div className="dashboard__card dashboard__card--map">
                        <div className="dashboard__card-header">
                            <h3>Project Locations</h3>
                            <div className="dashboard__card-actions">
                                <button className="dashboard__layer-btn active">Satellite</button>
                                <button className="dashboard__layer-btn">Sensors</button>
                                <button className="dashboard__layer-btn">Carbon Flux</button>
                            </div>
                        </div>
                        <div className="dashboard__map">
                            <div className="dashboard__map-placeholder">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l5.447 2.724A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                                </svg>
                                <span>Interactive Map</span>
                                <p>Showing 5 projects across Kenya with real-time sensor data</p>
                            </div>
                            {/* Project markers would be rendered here */}
                            <div className="dashboard__map-markers">
                                <div className="dashboard__marker" style={{ top: '45%', left: '65%' }}>
                                    <span className="dashboard__marker-dot"></span>
                                    <span className="dashboard__marker-label">Kasigau</span>
                                </div>
                                <div className="dashboard__marker" style={{ top: '50%', left: '55%' }}>
                                    <span className="dashboard__marker-dot"></span>
                                    <span className="dashboard__marker-label">Chyulu</span>
                                </div>
                                <div className="dashboard__marker" style={{ top: '42%', left: '70%' }}>
                                    <span className="dashboard__marker-dot"></span>
                                    <span className="dashboard__marker-label">Dakatcha</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Carbon Chart */}
                    <div className="dashboard__card">
                        <div className="dashboard__card-header">
                            <h3>Carbon Sequestration Trend</h3>
                            <span className="badge">Live</span>
                        </div>
                        <div className="dashboard__chart">
                            <div className="dashboard__chart-placeholder">
                                <div className="dashboard__chart-bars">
                                    {[65, 78, 82, 75, 90, 85, 92].map((height, i) => (
                                        <div
                                            key={i}
                                            className="dashboard__chart-bar"
                                            style={{ height: `${height}%` }}
                                        ></div>
                                    ))}
                                </div>
                                <div className="dashboard__chart-labels">
                                    <span>Mon</span>
                                    <span>Tue</span>
                                    <span>Wed</span>
                                    <span>Thu</span>
                                    <span>Fri</span>
                                    <span>Sat</span>
                                    <span>Sun</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Alerts */}
                    <div className="dashboard__card">
                        <div className="dashboard__card-header">
                            <h3>Recent Alerts</h3>
                            <a href="#" className="dashboard__view-all">View all</a>
                        </div>
                        <div className="dashboard__alerts">
                            {recentAlerts.map((alert, index) => (
                                <div key={index} className={`dashboard__alert dashboard__alert--${alert.type}`}>
                                    <div className="dashboard__alert-icon">
                                        {alert.type === 'warning' && (
                                            <svg viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                                            </svg>
                                        )}
                                        {alert.type === 'success' && (
                                            <svg viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        )}
                                        {alert.type === 'info' && (
                                            <svg viewBox="0 0 24 24" fill="currentColor">
                                                <path d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                        )}
                                    </div>
                                    <div className="dashboard__alert-content">
                                        <p>{alert.message}</p>
                                        <span>{alert.project} • {alert.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Compliance */}
                    <div className="dashboard__card">
                        <div className="dashboard__card-header">
                            <h3>Compliance Status</h3>
                            <span className="badge">94% Complete</span>
                        </div>
                        <div className="dashboard__compliance">
                            {complianceItems.map((item, index) => (
                                <div key={index} className="dashboard__compliance-item">
                                    <div className="dashboard__compliance-header">
                                        <span className="dashboard__compliance-name">{item.name}</span>
                                        <span className={`dashboard__compliance-status dashboard__compliance-status--${item.status}`}>
                                            {item.status === 'complete' && '✓ Complete'}
                                            {item.status === 'in-progress' && '◐ In Progress'}
                                            {item.status === 'pending' && '○ Pending'}
                                        </span>
                                    </div>
                                    <div className="dashboard__progress">
                                        <div
                                            className="dashboard__progress-bar"
                                            style={{ width: `${item.progress}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardPage;
