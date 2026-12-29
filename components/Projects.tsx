"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { Project } from "@/data/portfolioData";
import ProjectModal from "./ProjectModal";
import { ExternalLink, Info, Sparkles, FolderGit2, Lightbulb } from "lucide-react";
import { GithubIcon } from "@/components/Icons";

export default function Projects() {
  const { data } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    { id: "all", label: data.ui.projects.filterAll },
    { id: "data", label: data.ui.projects.filterData },
    { id: "fullstack", label: data.ui.projects.filterFullstack },
  ];

  const topProjectIds = [
    "legal-rag-assistant",
    "text2sql-data-agent",
    "vlm-balance-sheet-extraction",
    "pfe-radar",
  ];
  const orderedProjects = [...data.projects].sort((a, b) => {
    const aRank = topProjectIds.indexOf(a.id);
    const bRank = topProjectIds.indexOf(b.id);
    if (aRank !== -1 || bRank !== -1) {
      return (aRank === -1 ? 99 : aRank) - (bRank === -1 ? 99 : bRank);
    }
    return 0;
  });
  const filteredProjects =
    activeCategory === "all"
      ? orderedProjects
      : orderedProjects.filter((p) => p.category === activeCategory);

  const featuredProjects = filteredProjects.filter((p) =>
    topProjectIds.includes(p.id)
  );
  const moreProjects = filteredProjects.filter(
    (p) => !topProjectIds.includes(p.id)
  );

  const renderCard = (project: Project, compact: boolean) => (
    <article
      key={project.id}
      className="glass-card project-card"
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        height: "100%",
        padding: compact ? "1.4rem" : "2rem",
        borderRadius: "var(--radius-lg)",
        position: "relative",
      }}
    >
      <div>
        {project.image && (
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            style={{
              width: "100%",
              aspectRatio: "16 / 10",
              objectFit: "cover",
              display: "block",
              borderRadius: "var(--radius-md)",
              border: "1px solid var(--border-subtle)",
              marginBottom: "1.25rem",
            }}
          />
        )}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: "1.2rem",
          }}
        >
          <span
            className="badge-pill"
            style={{ textTransform: "capitalize", fontSize: "0.78rem" }}
          >
            <FolderGit2 size={13} /> {project.category}
          </span>

          {["legal-rag-assistant","text2sql-data-agent","vlm-balance-sheet-extraction","pfe-radar"].includes(project.id) && (
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.3rem",
                fontSize: "0.78rem",
                color: "var(--accent-amber)",
                fontWeight: 600,
              }}
            >
              <Sparkles size={14} /> {data.ui.projects.featuredBadge}
            </span>
          )}
        </div>

        <h3
          style={{
            fontSize: compact ? "1.12rem" : "1.35rem",
            fontWeight: 700,
            marginBottom: "0.8rem",
            letterSpacing: "-0.015em",
          }}
        >
          {project.title}
        </h3>

        <p
          style={{
            color: "var(--text-muted)",
            fontSize: compact ? "0.88rem" : "0.93rem",
            lineHeight: 1.65,
            marginBottom: !compact && project.challenge ? "1rem" : "1.5rem",
          }}
        >
          {project.summary}
        </p>

        {!compact && project.problem && (
          <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: "0.75rem" }}>
            <strong style={{ color: "var(--accent-cyan)" }}>{data.ui.projects.problemTitle}: </strong>
            {project.problem}
          </p>
        )}
        {!compact && project.result && (
          <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6, marginBottom: "1rem" }}>
            <strong style={{ color: "var(--accent-emerald)" }}>{data.ui.projects.resultTitle}: </strong>
            {project.result}
          </p>
        )}

        {!compact && project.challenge && (
          <div
            style={{
              background: "rgba(245, 158, 11, 0.07)",
              border: "1px solid rgba(245, 158, 11, 0.22)",
              borderRadius: "var(--radius-md)",
              padding: "0.75rem 0.95rem",
              marginBottom: "1.35rem",
              fontSize: "0.82rem",
              lineHeight: 1.5,
              display: "flex",
              alignItems: "flex-start",
              gap: "0.55rem",
            }}
          >
            <Lightbulb
              size={15}
              style={{
                flexShrink: 0,
                marginTop: "2px",
                color: "var(--accent-amber)",
              }}
            />
            <span style={{ color: "var(--text-secondary)" }}>
              <strong style={{ color: "var(--accent-amber)", fontWeight: 600 }}>
                {data.ui.projects.challengeTitle || "Behind the Build"}:
              </strong>{" "}
              {project.challenge}
            </span>
          </div>
        )}

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "0.45rem",
            marginBottom: "1.8rem",
          }}
        >
          {project.tags.map((tag) => (
            <span key={tag} className="tech-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          paddingTop: "1.25rem",
          borderTop: "1px solid var(--border-subtle)",
        }}
      >
        <button
          onClick={() => setSelectedProject(project)}
          id={`details-btn-${project.id}`}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.4rem",
            minHeight: "44px",
            fontSize: "0.85rem",
            color: "var(--accent-cyan)",
            fontWeight: 600,
            transition: "opacity 0.2s",
          }}
        >
          <Info size={15} /> {data.ui.projects.caseStudyBtn}
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Repository"
              style={{
                color: "var(--text-muted)",
                display: "inline-flex",
                alignItems: "center",
                gap: "0.35rem",
                padding: "0.3rem",
                borderRadius: "6px",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-muted)")}
            >
              <GithubIcon size={18} />
              {!compact && <span style={{ fontSize: "0.82rem", fontWeight: 600 }}>GitHub</span>}
            </a>
          )}

          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ padding: "0.45rem 1rem", fontSize: "0.82rem" }}
            >
              {data.ui.projects.liveDemoBtn} <ExternalLink size={14} />
            </a>
          )}
        </div>
      </div>
    </article>
  );

  return (
    <section id="projects" className="section-wrapper">
      <div className="container">
        <div className="section-header">
          <div className="section-tag">{data.ui.projects.tag}</div>
          <h2 className="section-title">
            {data.ui.projects.title} <span className="gradient-text">{data.ui.projects.titleAccent}</span>
          </h2>
          <p className="section-subtitle">
            {data.ui.projects.subtitle}
          </p>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
            marginBottom: "3rem",
          }}
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              id={`filter-${cat.id}`}
              style={{
                padding: "0.55rem 1.25rem",
                minHeight: "44px",
                borderRadius: "var(--radius-full)",
                fontSize: "0.88rem",
                fontWeight: 600,
                transition: "all 0.2s ease",
                background:
                  activeCategory === cat.id
                    ? "var(--gradient-accent)"
                    : "rgba(255, 255, 255, 0.05)",
                color: activeCategory === cat.id ? "#fff" : "var(--text-muted)",
                border:
                  activeCategory === cat.id
                    ? "1px solid transparent"
                    : "1px solid var(--border-subtle)",
                boxShadow:
                  activeCategory === cat.id ? "var(--shadow-glow)" : "none",
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {featuredProjects.length > 0 && (
          <div className="projects-grid">
            {featuredProjects.map((project) => renderCard(project, false))}
          </div>
        )}

        {moreProjects.length > 0 && (
          <>
            <div
              className="section-header"
              style={{ marginTop: "4.5rem", marginBottom: "2.5rem" }}
            >
              <h3 className="section-title" style={{ fontSize: "1.7rem" }}>
                {data.ui.projects.moreTitle}
              </h3>
              <p className="section-subtitle">{data.ui.projects.moreSubtitle}</p>
            </div>
            <div className="projects-grid-compact">
              {moreProjects.map((project) => renderCard(project, true))}
            </div>
          </>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <style jsx>{`
        .projects-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.75rem;
          align-items: stretch;
        }

        .projects-grid-compact {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.25rem;
          align-items: stretch;
        }

        @media (min-width: 768px) {
          .projects-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .projects-grid-compact {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1080px) {
          .projects-grid-compact {
            grid-template-columns: repeat(3, 1fr);
          }
        }
      `}</style>
    </section>
  );
}
