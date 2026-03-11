import { useState, useEffect } from 'react'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { useTheme } from '../context/ThemeContext'
import Logo from './Logo'

const links = [
    { label: 'Home', href: '#home' },
    { label: 'Introduction', href: '#introduction' },
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
    const [open, setOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { theme, toggle } = useTheme()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20)
        window.addEventListener('scroll', onScroll)
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <header
            style={{
                position: 'fixed',
                top: 0, left: 0, right: 0,
                zIndex: 1000,
                transition: 'all 0.3s ease',
                background: scrolled ? 'var(--nav-bg-scroll)' : 'transparent',
                backdropFilter: scrolled ? 'blur(14px)' : 'none',
                borderBottom: scrolled
                    ? '1px solid var(--border-accent)'
                    : '1px solid transparent',
            }}
        >
            {/* Ethiopian stripe */}
            <div className="eth-stripe" />

            <nav
                style={{
                    maxWidth: '1200px',
                    margin: '0 auto',
                    padding: '0 24px',
                    height: '58px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                {/* Logo */}
                <a href="#home" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
                    <Logo size={36} />
                </a>

                {/* Desktop nav */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }} className="desktop-nav">
                    {links.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            style={{
                                color: 'var(--text-muted)',
                                textDecoration: 'none',
                                fontSize: '13px',
                                fontWeight: 500,
                                padding: '6px 13px',
                                borderRadius: '7px',
                                transition: 'all 0.2s',
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.color = 'var(--text-primary)'
                                e.currentTarget.style.background = 'var(--accent-bg)'
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.color = 'var(--text-muted)'
                                e.currentTarget.style.background = 'transparent'
                            }}
                        >
                            {l.label}
                        </a>
                    ))}

                    {/* Theme toggle */}
                    <button
                        onClick={toggle}
                        title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                        style={{
                            marginLeft: '6px',
                            width: '34px', height: '34px',
                            borderRadius: '8px',
                            border: '1px solid var(--border)',
                            background: 'var(--bg-card)',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.2s',
                            flexShrink: 0,
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--accent)'
                            e.currentTarget.style.color = 'var(--accent)'
                            e.currentTarget.style.background = 'var(--accent-bg)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border)'
                            e.currentTarget.style.color = 'var(--text-muted)'
                            e.currentTarget.style.background = 'var(--bg-card)'
                        }}
                    >
                        {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
                    </button>

                    {/* CTA */}
                    <a
                        href="#contact"
                        style={{
                            marginLeft: '6px',
                            background: 'var(--accent)',
                            color: 'white',
                            textDecoration: 'none',
                            fontSize: '12px',
                            fontWeight: 600,
                            padding: '7px 16px',
                            borderRadius: '7px',
                            letterSpacing: '0.02em',
                            transition: 'all 0.2s',
                            whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-dark)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)' }}
                    >
                        Get in Touch
                    </a>
                </div>

                {/* Mobile controls */}
                <div style={{ display: 'none', alignItems: 'center', gap: '8px' }} className="mobile-controls">
                    <button
                        onClick={toggle}
                        title="Toggle theme"
                        style={{
                            width: '32px', height: '32px',
                            borderRadius: '7px',
                            border: '1px solid var(--border)',
                            background: 'var(--bg-card)',
                            color: 'var(--text-muted)',
                            cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                    >
                        {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
                    </button>
                    <button
                        onClick={() => setOpen(!open)}
                        style={{
                            background: 'none', border: 'none',
                            color: 'var(--text-primary)',
                            cursor: 'pointer', padding: '4px',
                        }}
                        aria-label="Toggle menu"
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            {open && (
                <div
                    style={{
                        background: 'var(--nav-bg-scroll)',
                        backdropFilter: 'blur(16px)',
                        borderTop: '1px solid var(--border)',
                        padding: '10px 24px 16px',
                    }}
                >
                    {links.map((l) => (
                        <a
                            key={l.label}
                            href={l.href}
                            onClick={() => setOpen(false)}
                            style={{
                                display: 'block',
                                color: 'var(--text-secondary)',
                                textDecoration: 'none',
                                fontSize: '14px',
                                fontWeight: 500,
                                padding: '11px 0',
                                borderBottom: '1px solid var(--border)',
                            }}
                        >
                            {l.label}
                        </a>
                    ))}
                </div>
            )}

            <style>{`
        @media (max-width: 680px) {
          .desktop-nav    { display: none !important; }
          .mobile-controls{ display: flex !important; }
        }
      `}</style>
        </header>
    )
}
