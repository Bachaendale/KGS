import { useEffect, useRef } from 'react'
import { Mail, ChevronDown, Shield, Globe } from 'lucide-react'

export default function Hero() {
    const heroRef = useRef(null)

    useEffect(() => {
        const onScroll = () => {
            if (heroRef.current) {
                heroRef.current.style.backgroundPositionY = `${window.scrollY * 0.3}px`
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <section
            id="home"
            ref={heroRef}
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden',
                background: 'var(--bg-base)',
                backgroundImage: `
          radial-gradient(ellipse 80% 60% at 50% 0%, var(--glow-color) 0%, transparent 70%),
          radial-gradient(circle at 20% 80%, rgba(29,78,216,0.06) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(59,130,246,0.05) 0%, transparent 50%)
        `,
                padding: '130px 24px 90px',
                textAlign: 'center',
                transition: 'background-color 0.3s ease',
            }}
        >
            {/* Grid overlay */}
            <div
                style={{
                    position: 'absolute', inset: 0,
                    backgroundImage: `
            linear-gradient(var(--grid-line) 1px, transparent 1px),
            linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)
          `,
                    backgroundSize: '52px 52px',
                    pointerEvents: 'none',
                    transition: 'all 0.3s ease',
                }}
            />

            {/* Glowing orb */}
            <div
                style={{
                    position: 'absolute',
                    top: '22%', left: '50%',
                    transform: 'translateX(-50%)',
                    width: '640px', height: '320px',
                    background: 'radial-gradient(ellipse, var(--glow-color) 0%, transparent 70%)',
                    pointerEvents: 'none',
                    filter: 'blur(40px)',
                    transition: 'all 0.3s ease',
                }}
            />

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '860px' }} className="fade-in-up">
                {/* Partnership badge */}
                <div
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        background: 'var(--badge-bg)',
                        border: '1px solid var(--badge-border)',
                        borderRadius: '20px',
                        padding: '6px 16px',
                        marginBottom: '32px',
                        fontSize: '12px',
                        color: 'var(--accent-light)',
                        fontWeight: 500,
                        letterSpacing: '0.04em',
                        transition: 'all 0.3s ease',
                    }}
                >
                    <Globe size={12} />
                    Ethiopian-Origin US Engineers · Tyler Technologies Partner
                </div>

                {/* Headline */}
                <h1
                    style={{
                        fontSize: 'clamp(28px, 5vw, 54px)',
                        fontWeight: 700,
                        color: 'var(--text-primary)',
                        lineHeight: 1.12,
                        letterSpacing: '-0.025em',
                        margin: '0 0 20px',
                        transition: 'color 0.3s ease',
                    }}
                >
                    Revolutionizing{' '}
                    <span
                        style={{
                            background: 'linear-gradient(135deg, var(--accent-light), var(--accent))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                        }}
                    >
                        Federal & Regional
                    </span>
                    <br />Agencies Through Innovative Technology
                </h1>

                {/* Sub */}
                <p
                    style={{
                        fontSize: '15px',
                        color: 'var(--text-muted)',
                        maxWidth: '580px',
                        margin: '0 auto 12px',
                        lineHeight: 1.75,
                        transition: 'color 0.3s ease',
                    }}
                >
                    Partnering with Tyler Technologies to deliver proven, secure government software
                    tailored for Ethiopia's federal and regional public sector.
                </p>

                {/* Trust badges */}
                <div
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '24px',
                        margin: '20px 0 36px',
                        flexWrap: 'wrap',
                    }}
                >
                    {[
                        { icon: <Shield size={12} />, label: 'FedRAMP Certified' },
                        { icon: <Shield size={12} />, label: 'NIST Compliant' },
                        { icon: <Globe size={12} />, label: '97% of US Agencies' },
                    ].map((b) => (
                        <div
                            key={b.label}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                fontSize: '12px', color: 'var(--text-faint)', fontWeight: 500,
                                transition: 'color 0.3s ease',
                            }}
                        >
                            <span style={{ color: 'var(--accent-light)' }}>{b.icon}</span>
                            {b.label}
                        </div>
                    ))}
                </div>

                {/* CTAs */}
                <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a
                        href="#contact"
                        style={{
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            background: 'transparent',
                            color: 'var(--text-primary)',
                            textDecoration: 'none',
                            fontSize: '13px', fontWeight: 600,
                            padding: '11px 22px', borderRadius: '9px',
                            border: '1px solid var(--border)',
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.borderColor = 'var(--accent)'
                            e.currentTarget.style.background = 'var(--accent-bg)'
                            e.currentTarget.style.color = 'var(--accent-light)'
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.borderColor = 'var(--border)'
                            e.currentTarget.style.background = 'transparent'
                            e.currentTarget.style.color = 'var(--text-primary)'
                        }}
                    >
                        <Mail size={14} />
                        Contact Us
                    </a>
                </div>
            </div>

            {/* Scroll cue */}
            <a
                href="#introduction"
                style={{
                    position: 'absolute', bottom: '36px', left: '50%',
                    transform: 'translateX(-50%)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '5px',
                    color: 'var(--text-faint)',
                    textDecoration: 'none',
                    animation: 'fadeInUp 1s ease 0.6s both',
                }}
            >
                <span style={{ fontSize: '10px', letterSpacing: '0.12em', fontWeight: 600 }}>SCROLL</span>
                <ChevronDown size={15} style={{ animation: 'bounce 2s infinite' }} />
            </a>
        </section>
    )
}
