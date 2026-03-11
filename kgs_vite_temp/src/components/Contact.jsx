import { Mail, Phone, Globe, MapPin, ExternalLink } from 'lucide-react'
import Logo from './Logo'

const contactItems = [
    {
        icon: <Mail size={15} />,
        label: 'Email',
        value: 'info@sobusinessgroup.com',
        href: 'mailto:info@sobusinessgroup.com',
    },
    {
        icon: <Phone size={15} />,
        label: 'Phone',
        value: '+1 301 312 1361',
        href: 'tel:+13013121361',
    },
    {
        icon: <Globe size={15} />,
        label: 'Website',
        value: 'www.kineticglobalitsolutions.com',
        href: 'https://www.kineticglobalitsolutions.com',
    },
    {
        icon: <MapPin size={15} />,
        label: 'Bridging',
        value: 'United States & Ethiopia',
        href: null,
    },
]

function SectionLabel({ children }) {
    return (
        <div
            style={{
                display: 'inline-flex', alignItems: 'center', gap: '7px',
                fontSize: '11px', fontWeight: 600, letterSpacing: '0.08em',
                color: 'var(--accent-light)', textTransform: 'uppercase',
                marginBottom: '10px',
            }}
        >
            <span style={{ display: 'inline-block', width: '22px', height: '1.5px', background: 'var(--accent)', borderRadius: '2px' }} />
            {children}
        </div>
    )
}

export default function Contact() {
    return (
        <section
            id="contact"
            style={{
                padding: '90px 24px 0',
                background: 'var(--bg-base)',
                transition: 'background 0.3s ease',
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Main content */}
                <div
                    style={{
                        display: 'flex', gap: '52px', flexWrap: 'wrap',
                        marginBottom: '72px', alignItems: 'flex-start',
                    }}
                >
                    {/* Left */}
                    <div style={{ flex: '1', minWidth: '270px' }}>
                        <SectionLabel>Contact</SectionLabel>
                        <h2
                            style={{
                                fontSize: 'clamp(20px, 3.2vw, 32px)', fontWeight: 700,
                                color: 'var(--text-primary)',
                                margin: '0 0 12px', letterSpacing: '-0.022em',
                                transition: 'color 0.3s',
                            }}
                        >
                            Let's Work Together
                        </h2>
                        <p
                            style={{
                                fontSize: '14px', color: 'var(--text-muted)',
                                lineHeight: 1.8, maxWidth: '400px',
                                margin: '0 0 28px', transition: 'color 0.3s',
                            }}
                        >
                            Ready to modernize Ethiopia's government services? Reach out to discuss
                            a pilot program, PoC deployment, or full rollout strategy.
                        </p>

                        {/* Contact items */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {contactItems.map((item) => (
                                <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                    <div
                                        style={{
                                            width: '34px', height: '34px', borderRadius: '8px',
                                            background: 'var(--accent-bg)',
                                            border: '1px solid var(--border-accent)',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            color: 'var(--accent-light)', flexShrink: 0,
                                            transition: 'all 0.3s',
                                        }}
                                    >
                                        {item.icon}
                                    </div>
                                    <div>
                                        <div
                                            style={{
                                                fontSize: '10px', color: 'var(--text-faint)',
                                                fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase',
                                                transition: 'color 0.3s',
                                            }}
                                        >
                                            {item.label}
                                        </div>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                style={{
                                                    fontSize: '13px', color: 'var(--text-secondary)',
                                                    textDecoration: 'none',
                                                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                                                    transition: 'color 0.2s',
                                                }}
                                                onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--accent-light)' }}
                                                onMouseLeave={(e) => { e.currentTarget.style.color = 'var(--text-secondary)' }}
                                            >
                                                {item.value}
                                                <ExternalLink size={11} style={{ opacity: 0.5 }} />
                                            </a>
                                        ) : (
                                            <span style={{ fontSize: '13px', color: 'var(--text-secondary)', transition: 'color 0.3s' }}>
                                                {item.value}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right — CTA card */}
                    <div style={{ flex: '1', minWidth: '270px' }}>
                        <div
                            style={{
                                background: 'var(--cta-card-bg)',
                                border: '1px solid var(--cta-card-border)',
                                borderRadius: '14px',
                                padding: '30px',
                                transition: 'all 0.3s',
                            }}
                        >
                            <div
                                style={{
                                    fontSize: '14px', fontWeight: 700,
                                    color: 'var(--text-primary)',
                                    marginBottom: '4px', transition: 'color 0.3s',
                                }}
                            >
                                Girma Tadesse
                            </div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '20px', transition: 'color 0.3s' }}>
                                Principal · Kinetic Global IT Solutions
                            </div>
                            <p
                                style={{
                                    fontSize: '13px', color: 'var(--text-muted)',
                                    lineHeight: 1.8, margin: '0 0 22px', transition: 'color 0.3s',
                                }}
                            >
                                Our team combines direct experience with US federal agencies (DHS, DOJ, Treasury)
                                and deep roots in Ethiopia — uniquely positioned to bridge both worlds.
                            </p>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                                <a
                                    href="mailto:info@sobusinessgroup.com"
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '7px',
                                        background: 'var(--accent)',
                                        color: 'white', textDecoration: 'none',
                                        fontSize: '12px', fontWeight: 600,
                                        padding: '10px 18px', borderRadius: '8px',
                                        transition: 'all 0.2s',
                                    }}
                                    onMouseEnter={(e) => { e.currentTarget.style.background = 'var(--accent-dark)'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                                    onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.transform = 'translateY(0)' }}
                                >
                                    <Mail size={13} />
                                    Send Email
                                </a>
                                <a
                                    href="tel:+13013121361"
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '7px',
                                        background: 'transparent',
                                        color: 'var(--text-primary)',
                                        textDecoration: 'none',
                                        fontSize: '12px', fontWeight: 600,
                                        padding: '10px 18px', borderRadius: '8px',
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
                                    <Phone size={13} />
                                    Call Us
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer bar */}
                <div
                    style={{
                        borderTop: '1px solid var(--footer-border)',
                        padding: '24px 0',
                        display: 'flex', alignItems: 'center',
                        justifyContent: 'space-between', flexWrap: 'wrap', gap: '14px',
                        transition: 'border-color 0.3s',
                    }}
                >
                    {/* Logo */}
                    <Logo size={28} />

                    {/* Ethiopian flag mini */}
                    <div style={{ display: 'flex', gap: '3px', alignItems: 'center' }}>
                        {['var(--eth-green)', 'var(--eth-yellow)', 'var(--eth-red)'].map((c, i) => (
                            <div key={i} style={{ width: '15px', height: '5px', borderRadius: '2px', background: c }} />
                        ))}
                        <span style={{ fontSize: '11px', color: 'var(--text-faint)', marginLeft: '7px', transition: 'color 0.3s' }}>
                            Made with pride · Ethiopia
                        </span>
                    </div>

                    <div style={{ fontSize: '11px', color: 'var(--text-faint)', transition: 'color 0.3s' }}>
                        © {new Date().getFullYear()} Kinetic Global IT Solutions
                    </div>
                </div>
            </div>
        </section>
    )
}
