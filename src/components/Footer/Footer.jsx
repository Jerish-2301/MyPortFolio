// src/components/Footer/Footer.jsx
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';
import { fadeInUp, viewportOptions } from '../../utils/animations';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'var(--bg-tertiary)',
        padding: '3rem 1.5rem 1.5rem',
        borderTop: '1px solid var(--border-color)',
        position: 'relative',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
          }}
        >
          {/* Back to Top Button */}
          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -4 }}
            whileTap={{ scale: 0.9 }}
            style={{
              width: '45px',
              height: '45px',
              borderRadius: '50%',
              background: 'var(--gradient-main)',
              color: '#fff',
              border: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.25rem',
              cursor: 'pointer',
              boxShadow: '0 4px 15px rgba(59,130,246,0.3)',
              position: 'absolute',
              top: '-22.5px',
            }}
            aria-label="Back to Top"
          >
            <FiArrowUp />
          </motion.button>

          {/* Social Links */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}
          >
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
                whileHover={{ y: -3, color: 'var(--accent-blue)' }}
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '1.4rem',
                  transition: 'color 0.2s ease',
                  padding: '0.5rem',
                }}
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>

          {/* Divider */}
          <div style={{ width: '100%', height: '1px', background: 'var(--border-color)', margin: '0.5rem 0' }} />

          {/* Copyright & Credit */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              textAlign: 'center',
            }}
          >
            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'Inter, sans-serif' }}>
              &copy; {currentYear > 2026 ? currentYear : 2026} Jerish M. All rights reserved.
            </p>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'Inter, sans-serif' }}>
              Designed &amp; Developed by{' '}
              <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>Jerish M</span>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
