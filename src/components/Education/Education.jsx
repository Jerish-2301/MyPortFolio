// src/components/Education/Education.jsx
import { motion } from 'framer-motion';
import { fadeInUp, fadeInLeft, staggerContainer, viewportOptions } from '../../utils/animations';
import { FiBook, FiAward, FiCalendar, FiMapPin } from 'react-icons/fi';

const education = [
  {
    id: 1,
    type: 'degree',
    degree: 'Bachelor of Engineering',
    department: 'Information Technology',
    institution: 'Ponjesly College of Engineering',
    location: 'Nagercoil, Tamil Nadu',
    duration: '2023 – 2027',
    cgpa: '8.76 / 10',
    highlights: [
      'Specializing in Full Stack Web Development',
      'Active Coding Club Member',
      'Technical Event Committee Member',
      'Strong foundation in Data Structures & Algorithms',
    ],
    color: '#3b82f6',
    icon: '🎓',
  },
  {
    id: 2,
    type: 'school',
    degree: 'Higher Secondary Certificate (HSC)',
    department: 'Computer Science Group',
    institution: 'St. Francis Xavier Higher Secondary School, Mankuzhy',
    location: 'Tamil Nadu',
    duration: '2020 – 2022',
    cgpa: 'Completed',
    highlights: [
      'Computer Science stream',
      'Foundation in programming concepts',
      'Active in school technical activities',
    ],
    color: '#a855f7',
    icon: '📚',
  },
];

export default function Education() {
  return (
    <section id="education" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h2 className="section-title">
            My <span className="gradient-text">Education</span>
          </h2>
          <p className="section-subtitle">
            Academic journey that shaped my technical foundation and passion for software development.
          </p>
        </motion.div>

        {/* Timeline */}
        <div style={{ position: 'relative', maxWidth: '800px', margin: '0 auto' }}>
          {/* Vertical Line */}
          <div
            style={{
              position: 'absolute',
              left: '28px',
              top: 0,
              bottom: 0,
              width: '2px',
              background: 'linear-gradient(to bottom, #3b82f6, #a855f7, transparent)',
              borderRadius: '1px',
            }}
          />

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', paddingLeft: '0' }}
          >
            {education.map((edu, idx) => (
              <motion.div
                key={edu.id}
                variants={fadeInLeft}
                style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}
              >
                {/* Timeline Node */}
                <div style={{ position: 'relative', flexShrink: 0 }}>
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.2, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                    style={{
                      width: '56px',
                      height: '56px',
                      borderRadius: '50%',
                      background: `${edu.color}22`,
                      border: `2px solid ${edu.color}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '1.4rem',
                      zIndex: 1,
                      position: 'relative',
                      boxShadow: `0 0 20px ${edu.color}44`,
                    }}
                  >
                    {edu.icon}
                  </motion.div>
                </div>

                {/* Card */}
                <motion.div
                  className="glass card-hover"
                  whileHover={{ scale: 1.01, x: 4 }}
                  style={{
                    flex: 1,
                    padding: '1.75rem',
                    borderRadius: '16px',
                    borderLeft: `3px solid ${edu.color}`,
                  }}
                >
                  {/* Type badge */}
                  <span
                    className="badge"
                    style={{
                      fontSize: '0.72rem',
                      marginBottom: '0.75rem',
                      display: 'inline-flex',
                      color: edu.color,
                      borderColor: `${edu.color}44`,
                      background: `${edu.color}11`,
                    }}
                  >
                    {edu.type === 'degree' ? <FiAward /> : <FiBook />}
                    {edu.type === 'degree' ? 'University' : 'School'}
                  </span>

                  <h3
                    style={{
                      fontSize: '1.2rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      fontFamily: 'Poppins, Inter, sans-serif',
                      marginBottom: '0.3rem',
                    }}
                  >
                    {edu.degree}
                  </h3>
                  <p
                    style={{
                      fontSize: '1rem',
                      fontWeight: 600,
                      color: edu.color,
                      marginBottom: '0.75rem',
                    }}
                  >
                    {edu.department}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', marginBottom: '1rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <FiMapPin style={{ color: edu.color }} /> {edu.institution}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <FiCalendar style={{ color: edu.color }} /> {edu.duration}
                    </span>
                    {edu.cgpa !== 'Completed' && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.85rem', fontWeight: 700, color: edu.color }}>
                        ⭐ CGPA: {edu.cgpa}
                      </span>
                    )}
                  </div>

                  {/* Highlights */}
                  <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                    {edu.highlights.map((h) => (
                      <li
                        key={h}
                        style={{
                          fontSize: '0.85rem',
                          color: 'var(--text-secondary)',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: '0.5rem',
                        }}
                      >
                        <span style={{ color: edu.color, marginTop: '2px', flexShrink: 0 }}>▹</span>
                        {h}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
