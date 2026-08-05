// src/components/Contact/Contact.jsx
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { fadeInUp, fadeInLeft, fadeInRight, viewportOptions } from '../../utils/animations';

// Replace these with your actual EmailJS credentials
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

const contactInfo = [
  { icon: <FiMail />,    label: 'Email',    value: 'jerish2301@gmail.com', href: 'mailto:jerish2301@gmail.com', color: '#3b82f6' },
  { icon: <FiPhone />,   label: 'Phone',    value: '+91-7200468539',       href: 'tel:+917200468539',           color: '#06b6d4' },
  { icon: <FiMapPin />,  label: 'Location', value: 'Nagercoil, Tamil Nadu, India', href: '#',                  color: '#a855f7' },
];

const socials = [
  { icon: <FiGithub />,   href: 'https://github.com/',   label: 'GitHub',   color: '#f0f0ff' },
  { icon: <FiLinkedin />, href: 'https://linkedin.com/', label: 'LinkedIn', color: '#0077b5' },
  { icon: <FiMail />,     href: 'mailto:jerish2301@gmail.com', label: 'Email', color: '#3b82f6' },
];

const initialForm = { name: '', email: '', subject: '', message: '' };

export default function Contact() {
  const formRef = useRef(null);
  const [form, setForm]       = useState(initialForm);
  const [status, setStatus]   = useState('idle'); // idle | loading | success | error
  const [errors, setErrors]   = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim())    e.name    = 'Name is required';
    if (!form.email.trim())   e.email   = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email';
    if (!form.subject.trim()) e.subject = 'Subject is required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }

    setStatus('loading');
    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setForm(initialForm);
      setTimeout(() => setStatus('idle'), 4000);
    } catch {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };

  return (
    <section id="contact" className="section" style={{ background: 'var(--bg-primary)' }}>
      <div className="container">
        {/* Header */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOptions}
        >
          <h2 className="section-title">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="section-subtitle">
            Have a project in mind or want to collaborate? I'd love to hear from you.
            Let's build something great together!
          </p>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2.5rem',
            alignItems: 'start',
          }}
        >
          {/* Left: Info Panel */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
            style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
          >
            <div className="glass" style={{ padding: '2rem', borderRadius: '20px' }}>
              <h3
                style={{
                  fontSize: '1.3rem',
                  fontWeight: 700,
                  color: 'var(--text-primary)',
                  fontFamily: 'Poppins, Inter, sans-serif',
                  marginBottom: '0.5rem',
                }}
              >
                Let's Talk 💬
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '1.5rem' }}>
                Whether you have a question, a project idea, or just want to say hello — 
                I'm always open to new opportunities and conversations.
              </p>

              {/* Contact Info Items */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {contactInfo.map(({ icon, label, value, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('http') ? '_blank' : '_self'}
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '0.875rem 1rem',
                      borderRadius: '12px',
                      background: `${color}0d`,
                      border: `1px solid ${color}22`,
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = `${color}1a`; }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = `${color}0d`; }}
                  >
                    <div
                      style={{
                        width: '40px',
                        height: '40px',
                        borderRadius: '10px',
                        background: `${color}22`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color,
                        fontSize: '1.1rem',
                        flexShrink: 0,
                      }}
                    >
                      {icon}
                    </div>
                    <div>
                      <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '0.1rem' }}>
                        {label}
                      </div>
                      <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                        {value}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Social Links */}
              <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.75rem' }}>
                {socials.map(({ icon, href, label, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.15, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      background: 'var(--glass-bg)',
                      border: '1px solid var(--glass-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-secondary)',
                      fontSize: '1.15rem',
                      textDecoration: 'none',
                      transition: 'all 0.2s ease',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.color = color; e.currentTarget.style.borderColor = color; }}
                    onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; }}
                  >
                    {icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Map Placeholder */}
            <div
              className="glass"
              style={{
                borderRadius: '16px',
                overflow: 'hidden',
                height: '180px',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
                gap: '0.5rem',
              }}
            >
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, rgba(59,130,246,0.08), rgba(168,85,247,0.08))' }} />
              <FiMapPin style={{ fontSize: '2rem', color: 'var(--accent-blue)', position: 'relative' }} />
              <p style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)', position: 'relative' }}>Nagercoil, Tamil Nadu</p>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', position: 'relative' }}>India 🇮🇳</p>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOptions}
          >
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="glass"
              style={{ padding: '2rem', borderRadius: '20px', display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
              noValidate
            >
              <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', fontFamily: 'Poppins, Inter, sans-serif', marginBottom: '0.25rem' }}>
                Send a Message ✉️
              </h3>

              {/* Name + Email Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                <div>
                  <label htmlFor="contact-name" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="John Doe"
                    value={form.name}
                    onChange={handleChange}
                    className="form-input"
                    aria-invalid={!!errors.name}
                    autoComplete="name"
                  />
                  {errors.name && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '0.3rem' }}>{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className="form-input"
                    aria-invalid={!!errors.email}
                    autoComplete="email"
                  />
                  {errors.email && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '0.3rem' }}>{errors.email}</p>}
                </div>
              </div>

              {/* Subject */}
              <div>
                <label htmlFor="contact-subject" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
                  Subject *
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Project Collaboration / Internship Opportunity"
                  value={form.subject}
                  onChange={handleChange}
                  className="form-input"
                  aria-invalid={!!errors.subject}
                />
                {errors.subject && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '0.3rem' }}>{errors.subject}</p>}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="contact-message" style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.4rem' }}>
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={handleChange}
                  className="form-input"
                  aria-invalid={!!errors.message}
                  style={{ resize: 'vertical', minHeight: '130px' }}
                />
                {errors.message && <p style={{ fontSize: '0.75rem', color: '#ef4444', marginTop: '0.3rem' }}>{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status === 'loading'}
                className="btn btn-primary"
                whileHover={status !== 'loading' ? { scale: 1.02, y: -2 } : {}}
                whileTap={status !== 'loading' ? { scale: 0.98 } : {}}
                style={{
                  justifyContent: 'center',
                  width: '100%',
                  opacity: status === 'loading' ? 0.7 : 1,
                  cursor: status === 'loading' ? 'not-allowed' : 'pointer',
                }}
              >
                {status === 'loading' ? (
                  <>
                    <motion.div
                      style={{ width: '16px', height: '16px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', borderRadius: '50%' }}
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Sending...
                  </>
                ) : (
                  <><FiSend /> Send Message</>
                )}
              </motion.button>

              {/* Status Messages */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.875rem 1rem',
                    borderRadius: '10px',
                    background: 'rgba(16,185,129,0.1)',
                    border: '1px solid rgba(16,185,129,0.3)',
                    color: '#10b981',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  <FiCheckCircle /> Message sent successfully! I'll reply soon. 🎉
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    padding: '0.875rem 1rem',
                    borderRadius: '10px',
                    background: 'rgba(239,68,68,0.1)',
                    border: '1px solid rgba(239,68,68,0.3)',
                    color: '#ef4444',
                    fontSize: '0.88rem',
                    fontWeight: 600,
                  }}
                >
                  <FiAlertCircle /> Something went wrong. Please try again or email me directly.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
