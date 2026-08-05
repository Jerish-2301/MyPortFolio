// src/components/Skills/Skills.jsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skillCategories } from '../../data/skills';
import { fadeInUp, staggerContainer, viewportOptions } from '../../utils/animations';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

function SkillBar({ name, level, icon, color, visible }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <span>{icon}</span> {name}
        </span>
        <span style={{ fontSize: '0.8rem', fontWeight: 700, color }}>
          {level}%
        </span>
      </div>
      <div className="progress-track">
        <motion.div
          className="skill-bar-fill"
          style={{ background: `linear-gradient(90deg, ${color}99, ${color})` }}
          initial={{ width: 0 }}
          animate={{ width: visible ? `${level}%` : 0 }}
          transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1], delay: 0.1 }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [activeTab, setActiveTab] = useState('frontend');
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const active = skillCategories.find((c) => c.id === activeTab);

  return (
    <section id="skills" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h2 className="section-title">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="section-subtitle">
            A curated showcase of my technical expertise across the full development stack.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.6rem',
            justifyContent: 'center',
            marginBottom: '2.5rem',
          }}
        >
          {skillCategories.map((cat) => (
            <motion.button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              style={{
                padding: '0.55rem 1.15rem',
                borderRadius: '50px',
                border: activeTab === cat.id ? `1px solid ${cat.color}` : '1px solid var(--glass-border)',
                background: activeTab === cat.id ? `${cat.color}22` : 'var(--glass-bg)',
                color: activeTab === cat.id ? cat.color : 'var(--text-secondary)',
                fontSize: '0.85rem',
                fontWeight: activeTab === cat.id ? 700 : 500,
                fontFamily: 'Inter, sans-serif',
                cursor: 'pointer',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.25s ease',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem',
              }}
            >
              <span>{cat.icon}</span> {cat.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Skill Panel */}
        <AnimatePresence mode="wait">
          {active && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
              ref={ref}
            >
              <div
                className="glass"
                style={{
                  padding: '2rem',
                  borderRadius: '20px',
                  borderTop: `3px solid ${active.color}`,
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: '1.5rem 2.5rem',
                }}
              >
                {active.skills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    {...skill}
                    color={active.color}
                    visible={inView}
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* All Skills Badges Overview */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          style={{ marginTop: '3rem', textAlign: 'center' }}
        >
          <p
            style={{
              fontSize: '0.85rem',
              color: 'var(--text-muted)',
              marginBottom: '1.25rem',
              fontFamily: 'Inter, sans-serif',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            All Technologies
          </p>
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', justifyContent: 'center' }}
          >
            {skillCategories.flatMap((cat) =>
              cat.skills.map((skill) => (
                <motion.span
                  key={`${cat.id}-${skill.name}`}
                  variants={fadeInUp}
                  whileHover={{ scale: 1.08, y: -2 }}
                  className="badge"
                  style={{ cursor: 'default', color: cat.color, borderColor: `${cat.color}44`, background: `${cat.color}11` }}
                >
                  {skill.icon} {skill.name}
                </motion.span>
              ))
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
