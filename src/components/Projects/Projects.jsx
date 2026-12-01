// src/components/Projects/Projects.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCode } from 'react-icons/fi';
import { projects } from '../../data/projects';
import { fadeInUp, staggerContainer, viewportOptions } from '../../utils/animations';

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={fadeInUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ position: 'relative', height: '100%' }}
    >
      <motion.div
        animate={{ y: hovered ? -12 : 0, scale: hovered ? 1.02 : 1 }}
        transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
        className="glass"
        style={{
          borderRadius: '20px',
          overflow: 'hidden',
          border: hovered ? `1px solid ${project.color}66` : '1px solid var(--glass-border)',
          boxShadow: hovered ? `0 20px 60px ${project.color}22, 0 0 0 1px ${project.color}22` : 'var(--glass-shadow)',
          transition: 'border 0.3s ease, box-shadow 0.3s ease',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Image */}
        <div
          style={{
            position: 'relative',
            height: '220px',
            overflow: 'hidden',
            background: 'var(--bg-tertiary)',
            flexShrink: 0,
          }}
        >
          <img
            src={project.image}
            alt={project.title}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              transition: 'transform 0.4s ease',
              transform: hovered ? 'scale(1.06)' : 'scale(1)',
            }}
            loading="lazy"
          />

          {/* Gradient Overlay */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(135deg, ${project.color}cc, rgba(0,0,0,0.7))`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem',
              pointerEvents: hovered ? 'auto' : 'none',
            }}
          >
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Live Demo`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
                padding: '0.6rem 1.2rem',
                borderRadius: '50px',
                background: 'rgba(255,255,255,0.95)',
                color: '#0f172a',
                fontWeight: 700,
                fontSize: '0.85rem',
                textDecoration: 'none',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <FiExternalLink /> Live Demo
            </motion.a>
            {project.githubUrl && project.githubUrl !== '#' && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '50px',
                  background: 'rgba(0,0,0,0.6)',
                  color: '#fff',
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  textDecoration: 'none',
                  fontFamily: 'Inter, sans-serif',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <FiGithub /> GitHub
              </motion.a>
            )}
          </motion.div>

          {/* Category badge on image */}
          <span
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              padding: '0.25rem 0.75rem',
              borderRadius: '50px',
              fontSize: '0.72rem',
              fontWeight: 700,
              background: `${project.color}dd`,
              color: '#fff',
              fontFamily: 'Inter, sans-serif',
              backdropFilter: 'blur(10px)',
            }}
          >
            {project.category}
          </span>

          {/* Index */}
          <span
            style={{
              position: 'absolute',
              top: '12px',
              left: '12px',
              width: '30px',
              height: '30px',
              borderRadius: '50%',
              background: 'rgba(0,0,0,0.5)',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '0.8rem',
              fontWeight: 800,
              backdropFilter: 'blur(10px)',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        {/* Content */}
        <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
          <h3
            style={{
              fontSize: '1.15rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              fontFamily: 'Poppins, Inter, sans-serif',
              marginBottom: '0.6rem',
              lineHeight: 1.3,
            }}
          >
            {project.title}
          </h3>

          <p
            style={{
              fontSize: '0.875rem',
              color: 'var(--text-secondary)',
              lineHeight: 1.7,
              marginBottom: '1.25rem',
            }}
          >
            {project.description}
          </p>

          {/* Tech Badges */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.25rem' }}>
            {project.tech.map((t) => (
              <span
                key={t}
                style={{
                  padding: '0.2rem 0.65rem',
                  borderRadius: '50px',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  background: `${project.color}15`,
                  color: project.color,
                  border: `1px solid ${project.color}33`,
                  fontFamily: 'Inter, sans-serif',
                }}
              >
                {t}
              </span>
            ))}
          </div>

          {/* Bottom Links (visible when not hovered) */}
          <div style={{ display: 'flex', gap: '0.75rem', marginTop: 'auto' }}>
            <motion.a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} Live Demo`}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              className="btn btn-primary"
              style={{ flex: 1, justifyContent: 'center', padding: '0.65rem 1rem', fontSize: '0.85rem' }}
            >
              <FiExternalLink /> Live Demo
            </motion.a>
            {project.githubUrl && project.githubUrl !== '#' && (
              <motion.a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn btn-secondary"
                style={{ flex: 1, justifyContent: 'center', padding: '0.65rem 1rem', fontSize: '0.85rem' }}
              >
                <FiGithub /> Code
              </motion.a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <section id="projects" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-subtitle">
            A collection of my best work — from full stack applications to creative front-end experiences.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))',
            gap: '1.75rem',
          }}
        >
          {featuredProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          style={{ textAlign: 'center', marginTop: '3rem' }}
        >
          <a
            href="https://github.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            style={{ display: 'inline-flex' }}
          >
            <FiGithub /> View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
