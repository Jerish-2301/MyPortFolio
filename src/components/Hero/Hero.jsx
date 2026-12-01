// src/components/Hero/Hero.jsx
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight, FiEye } from 'react-icons/fi';
import { fadeInLeft, fadeInRight, fadeInUp, staggerContainer } from '../../utils/animations';

const techIcons = [
  { icon: '⚛️', label: 'React',    angle: 0   },
  { icon: '🟢', label: 'Node',     angle: 60  },
  { icon: '🍃', label: 'MongoDB',  angle: 120 },
  { icon: '⚡', label: 'JS',       angle: 180 },
  { icon: '🐍', label: 'Python',   angle: 240 },
  { icon: '☕', label: 'Java',     angle: 300 },
];

export default function Hero() {
  const heroRef = useRef(null);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="section animated-gradient-bg"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        paddingTop: 'calc(var(--nav-height) + 2rem)',
      }}
    >
      {/* Blobs */}
      <div className="blob blob-1" style={{ width: '600px', height: '600px', background: '#3b82f6', top: '-100px', left: '-200px' }} />
      <div className="blob blob-2" style={{ width: '500px', height: '500px', background: '#a855f7', bottom: '-100px', right: '-150px' }} />
      <div className="blob blob-3" style={{ width: '300px', height: '300px', background: '#06b6d4', top: '40%', left: '40%' }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '3rem',
            alignItems: 'center',
          }}
        >
          {/* Left: Text Content */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          >
            {/* Greeting badge */}
            <motion.div variants={fadeInUp}>
              <span
                className="badge"
                style={{ fontSize: '0.85rem', padding: '0.4rem 1rem' }}
              >
                👋 Hello, I'm
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeInUp}
              style={{
                fontSize: 'clamp(2.8rem, 6vw, 4.5rem)',
                fontWeight: 900,
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                fontFamily: 'Poppins, Inter, sans-serif',
              }}
            >
              <span style={{ color: 'var(--text-primary)' }}>Jerish</span>
              {' '}
              <span className="gradient-text">M</span>
            </motion.h1>

            {/* Typing Animation */}
            <motion.div
              variants={fadeInUp}
              style={{
                fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)',
                fontWeight: 600,
                color: 'var(--accent-cyan)',
                fontFamily: 'Inter, sans-serif',
                minHeight: '2.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>&gt;</span>
              <TypeAnimation
                sequence={[
                  'Full Stack Developer',   2000,
                  'React Developer',        2000,
                  'Node.js Developer',      2000,
                  'AI Enthusiast',          2000,
                  'Problem Solver',         2000,
                ]}
                wrapper="span"
                speed={50}
                deletionSpeed={70}
                repeat={Infinity}
                cursor={true}
              />
            </motion.div>

            {/* Tagline */}
            <motion.p variants={fadeInUp} style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', letterSpacing: '0.05em', fontWeight: 500 }}>
              Information Technology Student · AI Enthusiast · Web Developer
            </motion.p>

            {/* Description */}
            <motion.p
              variants={fadeInUp}
              style={{
                fontSize: '1rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.8,
                maxWidth: '520px',
              }}
            >
              Motivated and detail-oriented IT student passionate about building{' '}
              <span style={{ color: 'var(--accent-blue)', fontWeight: 600 }}>scalable web applications</span>,{' '}
              <span style={{ color: 'var(--accent-purple)', fontWeight: 600 }}>AI-powered solutions</span>, and{' '}
              modern digital experiences.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              variants={fadeInUp}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <motion.button
                onClick={scrollToProjects}
                className="btn btn-primary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiEye /> View Projects
              </motion.button>
              <motion.a
                href="/resume.pdf"
                download
                className="btn btn-secondary"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiDownload /> Download Resume
              </motion.a>
              <motion.button
                onClick={scrollToContact}
                className="btn btn-outline"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <FiArrowRight /> Contact Me
              </motion.button>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={fadeInUp} style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>Find me on</span>
              {[
                { icon: <FiGithub />, href: 'https://github.com/', label: 'GitHub' },
                { icon: <FiLinkedin />, href: 'https://linkedin.com/', label: 'LinkedIn' },
                { icon: <FiMail />, href: 'mailto:jerish2301@gmail.com', label: 'Email' },
              ].map(({ icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.2, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '42px',
                    height: '42px',
                    borderRadius: '12px',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    color: 'var(--text-secondary)',
                    fontSize: '1.1rem',
                    textDecoration: 'none',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--accent-blue)';
                    e.currentTarget.style.borderColor = 'var(--accent-blue)';
                    e.currentTarget.style.background = 'rgba(59,130,246,0.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--text-secondary)';
                    e.currentTarget.style.borderColor = 'var(--glass-border)';
                    e.currentTarget.style.background = 'var(--glass-bg)';
                  }}
                >
                  {icon}
                </motion.a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Profile Photo */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            animate="visible"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              position: 'relative',
              minHeight: '380px',
            }}
          >
            {/* Orbiting Tech Icons */}
            {techIcons.map(({ icon, label, angle }) => {
              const rad = (angle * Math.PI) / 180;
              const r = 170;
              const x = Math.cos(rad) * r;
              const y = Math.sin(rad) * r;
              return (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + angle / 600, duration: 0.4 }}
                  style={{
                    position: 'absolute',
                    left: `calc(50% + ${x}px)`,
                    top: `calc(50% + ${y}px)`,
                    transform: 'translate(-50%, -50%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '44px',
                    height: '44px',
                    borderRadius: '12px',
                    background: 'var(--glass-bg)',
                    border: '1px solid var(--glass-border)',
                    backdropFilter: 'blur(10px)',
                    fontSize: '1.3rem',
                    boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                    zIndex: 1,
                  }}
                  title={label}
                  whileHover={{ scale: 1.3, rotate: 10 }}
                >
                  {icon}
                </motion.div>
              );
            })}

            {/* Glow rings */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '320px',
                height: '320px',
                borderRadius: '50%',
                border: '1px dashed rgba(59,130,246,0.25)',
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
              style={{
                position: 'absolute',
                width: '370px',
                height: '370px',
                borderRadius: '50%',
                border: '1px dashed rgba(168,85,247,0.2)',
              }}
            />

            {/* Profile Photo */}
            <motion.div
              className="glow-pulse"
              style={{
                width: '240px',
                height: '240px',
                borderRadius: '50%',
                padding: '4px',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4, #a855f7)',
                position: 'relative',
                zIndex: 2,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            >
              <img
                src="/images/jerish-profile.png"
                alt="Jerish M — Full Stack Developer"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  objectPosition: 'center',
                  display: 'block',
                  background: 'var(--bg-secondary)',
                }}
                loading="eager"
              />
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          style={{
            position: 'absolute',
            bottom: '-3rem',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.4rem',
            color: 'var(--text-muted)',
            fontSize: '0.75rem',
            fontFamily: 'Inter, sans-serif',
          }}
        >
          <span>Scroll down</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '20px',
              height: '32px',
              borderRadius: '10px',
              border: '2px solid var(--border-color)',
              display: 'flex',
              justifyContent: 'center',
              paddingTop: '4px',
            }}
          >
            <div
              style={{
                width: '3px',
                height: '8px',
                borderRadius: '9999px',
                background: 'var(--accent-blue)',
              }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
