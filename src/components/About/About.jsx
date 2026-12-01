// src/components/About/About.jsx
import { useRef, useEffect, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, viewportOptions } from '../../utils/animations';
import {
  FiCode, FiCpu, FiGlobe, FiLayers,
  FiTrendingUp, FiUsers, FiTarget, FiZap
} from 'react-icons/fi';

const traits = [
  { icon: <FiCode />,       label: 'Full Stack Dev',      desc: 'Building end-to-end web applications',           color: '#3b82f6' },
  { icon: <FiCpu />,        label: 'AI Enthusiast',        desc: 'Passionate about AI-powered solutions',          color: '#a855f7' },
  { icon: <FiGlobe />,      label: 'Web Developer',        desc: 'Crafting modern responsive interfaces',          color: '#06b6d4' },
  { icon: <FiLayers />,     label: 'REST API Dev',         desc: 'Designing scalable backend APIs',                color: '#ec4899' },
  { icon: <FiTrendingUp />, label: 'Continuous Learner',   desc: 'Always exploring emerging technologies',         color: '#f59e0b' },
  { icon: <FiUsers />,      label: 'Team Player',          desc: 'Thriving in collaborative environments',         color: '#10b981' },
  { icon: <FiTarget />,     label: 'Problem Solver',       desc: 'Analytical and solution-oriented mindset',       color: '#6366f1' },
  { icon: <FiZap />,        label: 'IT Student',           desc: 'B.E. Information Technology @ Ponjesly COE',    color: '#f97316' },
];

const stats = [
  { label: 'Projects Completed', value: 10, suffix: '+', icon: '🚀' },
  { label: 'Technologies',       value: 20, suffix: '+', icon: '💡' },
  { label: 'Certifications',     value: 5,  suffix: '+', icon: '🏆' },
  { label: 'Months Experience',  value: 18, suffix: '+', icon: '⏱️' },
];

function AnimatedCounter({ value, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const step = value / 60;
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function About() {
  return (
    <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h2 className="section-title">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle">
            Passionate about technology, driven by curiosity, and committed to building
            meaningful digital experiences.
          </p>
        </motion.div>

        {/* Stats Row */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
            gap: '1.25rem',
            marginBottom: '4rem',
          }}
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              className="glass card-hover"
              style={{
                padding: '1.5rem 1rem',
                textAlign: 'center',
                borderRadius: '16px',
              }}
            >
              <div style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>{stat.icon}</div>
              <div
                style={{
                  fontSize: '2.2rem',
                  fontWeight: 800,
                  fontFamily: 'Poppins, Inter, sans-serif',
                  background: 'linear-gradient(135deg, #3b82f6, #a855f7)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  lineHeight: 1,
                  marginBottom: '0.4rem',
                }}
              >
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500, lineHeight: 1.3 }}>
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Main Content: Text + Traits */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Description */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
              <div
                style={{
                  width: '88px',
                  height: '88px',
                  borderRadius: '50%',
                  padding: '3px',
                  background: 'var(--gradient-main)',
                  boxShadow: '0 8px 24px rgba(59, 130, 246, 0.25)',
                  flexShrink: 0,
                }}
              >
                <img
                  src="/images/jerish-profile.png"
                  alt="Jerish M"
                  style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    objectPosition: 'center',
                    display: 'block',
                    background: 'var(--bg-primary)',
                  }}
                />
              </div>

              <h3
                style={{
                  fontSize: '1.6rem',
                  fontWeight: 700,
                  fontFamily: 'Poppins, Inter, sans-serif',
                  color: 'var(--text-primary)',
                }}
              >
                A Passionate Developer
                <br />
                <span className="gradient-text">Building the Future</span>
              </h3>
            </div>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
              I'm <strong style={{ color: 'var(--text-primary)' }}>Jerish M</strong>, an Information Technology student
              at <strong style={{ color: 'var(--accent-blue)' }}>Ponjesly College of Engineering</strong> with a strong
              CGPA of <strong style={{ color: 'var(--accent-cyan)' }}>8.76/10</strong>. I thrive at the intersection
              of creativity and technology.
            </p>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
              My journey in software development has equipped me with hands-on experience in the
              <strong style={{ color: 'var(--accent-purple)' }}> MERN Stack</strong>, REST APIs, cloud deployment,
              and modern development workflows. I'm deeply passionate about integrating
              <strong style={{ color: 'var(--accent-cyan)' }}> AI-powered solutions</strong> into real-world applications.
            </p>

            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.9 }}>
              When I'm not coding, I'm exploring new technologies, contributing to open source,
              or participating in hackathons to sharpen my problem-solving skills.
            </p>

            <motion.a
              href="#contact"
              className="btn btn-primary"
              style={{ alignSelf: 'flex-start' }}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Let's Connect 🤝
            </motion.a>
          </motion.div>

          {/* Right: Traits Grid */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '1rem',
            }}
          >
            {traits.map((trait) => (
              <motion.div
                key={trait.label}
                variants={fadeInUp}
                className="glass card-hover"
                whileHover={{ scale: 1.04 }}
                style={{
                  padding: '1.2rem 1rem',
                  borderRadius: '14px',
                  cursor: 'default',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '10px',
                    background: `${trait.color}22`,
                    border: `1px solid ${trait.color}44`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.1rem',
                    color: trait.color,
                    marginBottom: '0.75rem',
                  }}
                >
                  {trait.icon}
                </div>
                <div
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 600,
                    color: 'var(--text-primary)',
                    marginBottom: '0.25rem',
                    fontFamily: 'Inter, sans-serif',
                  }}
                >
                  {trait.label}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                  {trait.desc}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
