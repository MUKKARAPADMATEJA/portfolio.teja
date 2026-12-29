import { useRef, useState } from 'react';
import { projectCategories, projects } from '../data/portfolio.js';
import { ArrowUpRight, GridIcon, ListIcon } from './Icons.jsx';
import ProjectVisual from './ProjectVisual.jsx';

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');
  const lastTriggerRef = useRef(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const handleOpen = (project, event) => {
    lastTriggerRef.current = event.currentTarget;
    onSelectProject(project, lastTriggerRef);
  };

  return (
    <section id="work" className="section">
      <div className="container">
        <div className="section-header reveal">
          <div>
            <span className="section-kicker mono">01 / Filmography &amp; Work</span>
            <h2 className="section-title">
              Short films &amp; <em>credits</em>
            </h2>
          </div>
          <p className="muted" style={{ margin: 0, maxWidth: '34ch', fontSize: '0.94rem' }}>
            3 short films as Editor and 1 as Cinematographer. Add titles and watch links in{' '}
            <code className="mono" style={{ textTransform: 'none', fontSize: '0.82rem' }}>
              src/data/portfolio.js
            </code>
            .
          </p>
        </div>

        <div className="projects-controls reveal">
          <div className="filter-tabs" role="tablist" aria-label="Filter projects by category">
            {projectCategories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`filter-tab${isActive ? ' is-active' : ''}`}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="view-toggle" role="group" aria-label="Project layout view">
            <button
              type="button"
              className={`view-btn${viewMode === 'grid' ? ' is-active' : ''}`}
              aria-pressed={viewMode === 'grid'}
              onClick={() => setViewMode('grid')}
            >
              <GridIcon />
              <span>Grid</span>
            </button>
            <button
              type="button"
              className={`view-btn${viewMode === 'index' ? ' is-active' : ''}`}
              aria-pressed={viewMode === 'index'}
              onClick={() => setViewMode('index')}
            >
              <ListIcon />
              <span>Index</span>
            </button>
          </div>
        </div>

        {viewMode === 'grid' ? (
          <div className="projects-grid">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                className="project-card"
                onClick={(event) => handleOpen(project, event)}
                aria-label={`Open details for ${project.title}`}
              >
                <div
                  className={`project-plate${project.poster ? ' has-poster' : ''}`}
                  style={project.posterBg ? { background: project.posterBg } : undefined}
                >
                  {project.poster ? (
                    <img src={project.poster} alt={`${project.title} poster`} loading="lazy" />
                  ) : (
                    <ProjectVisual theme={project.visualTheme} title={project.title} />
                  )}
                </div>

                <div className="project-card-body">
                  <div className="project-meta-line mono">
                    <span>
                      {project.index} — {project.category}
                    </span>
                    <span>{project.releaseDate || project.year}</span>
                  </div>

                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>

                  <div className="project-footer">
                    <div className="tag-row">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span className="tag" key={tag}>
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="project-open">
                      <span>View details</span>
                      <ArrowUpRight size={15} />
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="projects-index">
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                className="index-row"
                onClick={(event) => handleOpen(project, event)}
                aria-label={`Open details for ${project.title}`}
              >
                <span className="mono faint">{project.index}</span>
                <span className="index-title">{project.title}</span>
                <span className="index-desc">{project.summary}</span>
                <span className="mono faint index-cat">{project.category}</span>
                <span className="mono faint">{project.year}</span>
                <span className="index-arrow">
                  <ArrowUpRight size={16} />
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
