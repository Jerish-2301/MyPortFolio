// src/components/Achievements/Achievements.jsx
import { motion } from 'framer-motion';
import { achievements, extras } from '../../data/achievements';
import { fadeInUp, staggerContainer, viewportOptions } from '../../utils/animations';
import { FiCalendar } from 'react-icons/fi';

function AchievementCard({ item, index }) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ scale: 1.03, y: -6 }}
      className="glass"
      style={{
        padding: '1.5rem',
        borderRadius: '16px',
        cursor: 'default',
        borderTop: `3px solid ${item.color}`,
        transition: 'all 0.3s ease',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* BG accent */}
      <div
        style={{
          position: 'absolute',
          top: -30,
          right: -30,
          width: '100px',
          height: '100px',
          borderRadius: '50%',
          background: `${item.color}0d`,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: '14px',
          background: `${item.color}18`,
          border: `1px solid ${item.color}44`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.6rem',
          marginBottom: '1rem',
        }}
      >
        {item.icon}
      </div>

      <span
        style={{
          display: 'inline-block',
          padding: '0.2rem 0.65rem',
          borderRadius: '50px',
          fontSize: '0.68rem',
          fontWeight: 700,
          background: `${item.color}15`,
          color: item.color,
          fontFamily: 'Inter, sans-serif',
          marginBottom: '0.6rem',
          textTransform: 'uppercase',
          letterSpacing: '0.06em',
        }}
      >
        {item.category}
      </span>

      <h3
        style={{
          fontSize: '1rem',
          fontWeight: 700,
          color: 'var(--text-primary)',
          fontFamily: 'Poppins, Inter, sans-serif',
          marginBottom: '0.5rem',
          lineHeight: 1.35,
        }}
      >
        {item.title}
      </h3>

      <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
        {item.description}
      </p>
    </motion.div>
  );
}

function ExtraCard({ item }) {
  return (
    <motion.div
      variants={fadeInUp}
      whileHover={{ scale: 1.03, y: -4 }}
      className="glass"
      style={{
        padding: '1.5rem',
        borderRadius: '16px',
        display: 'flex',
        gap: '1.25rem',
        alignItems: 'flex-start',
        cursor: 'default',
        borderLeft: `3px solid ${item.color}`,
      }}
    >
      <div
        style={{
          width: '48px',
          height: '48px',
          flexShrink: 0,
          borderRadius: '12px',
          background: `${item.color}18`,
          border: `1px solid ${item.color}44`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1.4rem',
        }}
      >
        {item.icon}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.4rem' }}>
          <h4 style={{ fontSize: '0.98rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Poppins, Inter, sans-serif' }}>
            {item.title}
          </h4>
          <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: item.color, fontWeight: 600 }}>
            <FiCalendar /> {item.year}
          </span>
        </div>
        <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  return (
    <section id="achievements" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Achievements Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h2 className="section-title">
            Achievements &amp; <span className="gradient-text">Certifications</span>
          </h2>
          <p className="section-subtitle">
            Milestones, certifications, and recognitions that mark my professional growth.
          </p>
        </motion.div>

        {/* Achievements Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
            gap: '1.5rem',
            marginBottom: '5rem',
          }}
        >
          {achievements.map((item, i) => (
            <AchievementCard key={item.id} item={item} index={i} />
          ))}
        </motion.div>

        {/* Extra-Curricular Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h2 className="section-title" style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)' }}>
            Extra-Curricular <span className="gradient-text">Activities</span>
          </h2>
          <p className="section-subtitle" style={{ marginBottom: '2.5rem' }}>
            Beyond the code — leadership, collaboration, and competitive spirit.
          </p>
        </motion.div>

        {/* Extras Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {extras.map((item) => (
            <ExtraCard key={item.id} item={item} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
