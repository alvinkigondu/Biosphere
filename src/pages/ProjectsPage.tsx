import { useState } from 'react';
import { projects, projectTypes, verificationStatuses, impactLevels, type Project } from '../data/projects';
import './ProjectsPage.css';

const ProjectsPage = () => {
    const [selectedType, setSelectedType] = useState<string>('All');
    const [selectedStatus, setSelectedStatus] = useState<string>('All');
    const [selectedImpact, setSelectedImpact] = useState<string>('All');
    const [expandedProject, setExpandedProject] = useState<string | null>(null);

    const filteredProjects = projects.filter((project) => {
        const matchesType = selectedType === 'All' || project.type === selectedType;
        const matchesStatus = selectedStatus === 'All' || project.status === selectedStatus;
        const matchesImpact = selectedImpact === 'All' || project.communityImpact === selectedImpact;
        return matchesType && matchesStatus && matchesImpact;
    });

    const getStatusColor = (status: Project['status']) => {
        switch (status) {
            case 'Verified': return 'badge';
            case 'Pending': return 'badge badge-warning';
            case 'Under Review': return 'badge badge-blue';
            default: return 'badge';
        }
    };

    return (
        <div className="projects-page">
            {/* Hero Section */}
            <section className="projects-hero">
                <div className="container">
                    <span className="badge">Carbon Projects</span>
                    <h1>Explore <span className="gradient-text">Verified Projects</span></h1>
                    <p className="projects-hero__subtitle">
                        Discover carbon projects across Kenya that are making a real impact
                        on communities and the environment through verified carbon sequestration.
                    </p>
                </div>
                <div className="projects-hero__glow"></div>
            </section>

            {/* Filters Section */}
            <section className="projects-filters">
                <div className="container">
                    <div className="projects-filters__grid">
                        <div className="projects-filter">
                            <label>Project Type</label>
                            <div className="projects-filter__options">
                                {projectTypes.map((type) => (
                                    <button
                                        key={type}
                                        className={`projects-filter__btn ${selectedType === type ? 'active' : ''}`}
                                        onClick={() => setSelectedType(type)}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="projects-filter">
                            <label>Verification Status</label>
                            <div className="projects-filter__options">
                                {verificationStatuses.map((status) => (
                                    <button
                                        key={status}
                                        className={`projects-filter__btn ${selectedStatus === status ? 'active' : ''}`}
                                        onClick={() => setSelectedStatus(status)}
                                    >
                                        {status}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="projects-filter">
                            <label>Community Impact</label>
                            <div className="projects-filter__options">
                                {impactLevels.map((level) => (
                                    <button
                                        key={level}
                                        className={`projects-filter__btn ${selectedImpact === level ? 'active' : ''}`}
                                        onClick={() => setSelectedImpact(level)}
                                    >
                                        {level}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="projects-filters__count">
                        Showing <strong>{filteredProjects.length}</strong> of {projects.length} projects
                    </div>
                </div>
            </section>

            {/* Projects Grid */}
            <section className="projects-grid section">
                <div className="container">
                    <div className="projects-grid__list">
                        {filteredProjects.map((project) => (
                            <div
                                key={project.id}
                                className={`project-card ${expandedProject === project.id ? 'project-card--expanded' : ''}`}
                            >
                                <div className="project-card__header">
                                    <div className="project-card__badges">
                                        <span className={getStatusColor(project.status)}>{project.status}</span>
                                        <span className="badge badge-blue">{project.type}</span>
                                    </div>
                                    <h3 className="project-card__title">{project.name}</h3>
                                    <p className="project-card__location">
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        {project.location} • {project.region}
                                    </p>
                                </div>

                                <p className="project-card__description">{project.description}</p>

                                <div className="project-card__stats">
                                    <div className="project-card__stat">
                                        <span className="project-card__stat-value">{project.area}</span>
                                        <span className="project-card__stat-label">Protected Area</span>
                                    </div>
                                    <div className="project-card__stat">
                                        <span className="project-card__stat-value">{project.carbonImpact}</span>
                                        <span className="project-card__stat-label">{project.carbonUnit}</span>
                                    </div>
                                </div>

                                {expandedProject === project.id && (
                                    <div className="project-card__details">
                                        <div className="project-card__section">
                                            <h4>Partners</h4>
                                            <div className="project-card__tags">
                                                {project.partners.map((partner, i) => (
                                                    <span key={i} className="project-card__tag">{partner}</span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="project-card__section">
                                            <h4>Biodiversity Impact</h4>
                                            <ul className="project-card__list">
                                                {project.biodiversity.map((item, i) => (
                                                    <li key={i}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="project-card__section">
                                            <h4>Community Benefits</h4>
                                            <ul className="project-card__list">
                                                {project.communityBenefits.map((item, i) => (
                                                    <li key={i}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="project-card__section">
                                            <h4>Certifications</h4>
                                            <div className="project-card__tags">
                                                {project.certifications.map((cert, i) => (
                                                    <span key={i} className="project-card__tag project-card__tag--cert">{cert}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                                <button
                                    className="project-card__expand"
                                    onClick={() => setExpandedProject(
                                        expandedProject === project.id ? null : project.id
                                    )}
                                >
                                    {expandedProject === project.id ? (
                                        <>
                                            Show Less
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M5 15l7-7 7 7" />
                                            </svg>
                                        </>
                                    ) : (
                                        <>
                                            View Details
                                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M19 9l-7 7-7-7" />
                                            </svg>
                                        </>
                                    )}
                                </button>
                            </div>
                        ))}
                    </div>

                    {filteredProjects.length === 0 && (
                        <div className="projects-grid__empty">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                <path d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                            </svg>
                            <h3>No projects found</h3>
                            <p>Try adjusting your filters to see more projects.</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default ProjectsPage;
