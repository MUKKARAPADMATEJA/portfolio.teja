import { useEffect, useRef } from 'react';
import { ArrowUpRight, CloseIcon } from './Icons.jsx';
import ProjectVisual from './ProjectVisual.jsx';

export default function ProjectModal({ project, onClose }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-project-title"
      >
        <div className="modal-topbar">
          <span className="mono faint">
            {project.index} / {project.category} — {project.releaseDate || project.year}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close film details"
          >
            <CloseIcon size={17} />
          </button>
        </div>

        {(!project.verticalPoster || project.poster !== project.verticalPoster) && (
          <div
            className={`modal-plate${project.poster ? ' has-poster' : ''}`}
            style={project.posterBg ? { background: project.posterBg } : undefined}
          >
            {project.poster ? (
              <img src={project.poster} alt={`${project.title} poster`} />
            ) : (
              <ProjectVisual theme={project.visualTheme} title={project.title} />
            )}
          </div>
        )}

        <div className="modal-body">
          {project.verticalPoster ? (
            <div className="modal-poster-layout">
              <figure className="modal-vertical-poster">
                <a
                  href={project.verticalPoster}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open full-size poster for ${project.title}`}
                >
                  <img
                    src={project.verticalPoster}
                    alt={`${project.title} official vertical poster`}
                  />
                </a>
                <figcaption className="mono">Official Poster</figcaption>
              </figure>

              <div>
                <h2 id="modal-project-title" className="modal-title">
                  {project.title}
                </h2>
                {project.presentedBy && (
                  <p className="mono faint" style={{ margin: '0 0 1rem' }}>
                    Presented by {project.presentedBy}
                  </p>
                )}
                <p className="modal-lead">{project.summary}</p>

                <div className="modal-specs">
                  <div>
                    <span className="modal-spec-label">Role</span>
                    <span className="modal-spec-value">{project.role}</span>
                  </div>
                  <div>
                    <span className="modal-spec-label">Runtime</span>
                    <span className="modal-spec-value">{project.duration}</span>
                  </div>
                  <div>
                    <span className="modal-spec-label">Release</span>
                    <span className="modal-spec-value">{project.releaseDate || project.year}</span>
                  </div>
                  <div>
                    <span className="modal-spec-label">Discipline</span>
                    <span className="modal-spec-value">{project.category}</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <>
              <h2 id="modal-project-title" className="modal-title">
                {project.title}
              </h2>
              {project.presentedBy && (
                <p className="mono faint" style={{ margin: '0 0 1rem' }}>
                  Presented by {project.presentedBy}
                </p>
              )}
              <p className="modal-lead">{project.summary}</p>

              <div className="modal-specs">
                <div>
                  <span className="modal-spec-label">Role</span>
                  <span className="modal-spec-value">{project.role}</span>
                </div>
                <div>
                  <span className="modal-spec-label">Runtime</span>
                  <span className="modal-spec-value">{project.duration}</span>
                </div>
                <div>
                  <span className="modal-spec-label">Release</span>
                  <span className="modal-spec-value">{project.releaseDate || project.year}</span>
                </div>
                <div>
                  <span className="modal-spec-label">Discipline</span>
                  <span className="modal-spec-value">{project.category}</span>
                </div>
              </div>
            </>
          )}

          <div className="modal-sections">
            <div className="modal-section">
              <h3 className="modal-section-heading">Credit &amp; Context</h3>
              <p>{project.caseStudy.overview}</p>
            </div>
            <div className="modal-section">
              <h3 className="modal-section-heading">Process &amp; Craft</h3>
              <p>{project.caseStudy.approach}</p>
            </div>
            <div className="modal-section">
              <h3 className="modal-section-heading">Screening &amp; Notes</h3>
              <p>{project.caseStudy.outcome}</p>
            </div>
          </div>

          <div className="modal-metrics">
            {project.caseStudy.metrics.map((metric) => (
              <div key={metric.label}>
                <span className="modal-metric-value">{metric.value}</span>
                <span className="modal-metric-label">{metric.label}</span>
              </div>
            ))}
          </div>

          <div className="modal-actions">
            <div className="tag-row">
              {project.tags.map((tag) => (
                <span className="tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              {project.btsUrl && (
                <a
                  href={project.btsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                >
                  <span>Behind the scenes</span>
                  <ArrowUpRight size={14} />
                </a>
              )}
              {project.watchUrl ? (
                <a
                  href={project.watchUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <span>Watch film</span>
                  <ArrowUpRight size={14} />
                </a>
              ) : (
                <span className="mono faint">Add watchUrl to link film</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
