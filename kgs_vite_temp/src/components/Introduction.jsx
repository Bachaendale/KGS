import { Users, Award, Building2, TrendingUp, Lock, Code2 } from 'lucide-react'

const teamPoints = [
    { icon: <Users size={14} />, text: 'Ethiopian-origin US engineers with deep government IT expertise' },
    { icon: <Building2 size={14} />, text: 'Clients: DHS, DOJ, DOI, DOT, Treasury/IRS, FINRA & state agencies' },
    { icon: <Award size={14} />, text: 'Background in fintech, cryptography, and federal compliance' },
    { icon: <TrendingUp size={14} />, text: 'Entrepreneurs committed to community and economic growth' },
]

const tylerPoints = [
    { icon: <Building2 size={14} />, text: 'Trusted by 97% of US government agencies — 20+ product lines' },
    { icon: <Lock size={14} />, text: 'FedRAMP certified, NIST compliant, AES-256 encryption' },
    { icon: <Code2 size={14} />, text: 'Low-code, configurable platform — rapid deployment' },
    { icon: <TrendingUp size={14} />, text: 'Secure, flexible, affordable, and locally adaptable' },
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

function InfoCard({ title, subtitle, points }) {
    return (
        <div
            style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '14px',
                padding: '26px',
                flex: 1,
                minWidth: '270px',
                transition: 'border-color 0.25s, box-shadow 0.25s, background 0.3s',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-hover)'
                e.currentTarget.style.boxShadow = '0 4px 28px rgba(59,130,246,0.07)'
                e.currentTarget.style.background = 'var(--bg-card-hover)'
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.background = 'var(--bg-card)'
            }}
        >
            <div
                style={{
                    display: 'inline-block',
                    fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em',
                    color: 'var(--accent-light)',
                    background: 'var(--accent-bg)',
                    border: '1px solid var(--border-accent)',
                    borderRadius: '5px',
                    padding: '3px 9px',
                    marginBottom: '12px',
                    textTransform: 'uppercase',
                    transition: 'all 0.3s',
                }}
            >
                {subtitle}
            </div>
            <h3
                style={{
                    fontSize: '16px', fontWeight: 700,
                    color: 'var(--text-primary)',
                    margin: '0 0 18px', lineHeight: 1.3,
                    transition: 'color 0.3s',
                }}
            >
                {title}
            </h3>
            <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                {points.map((p, i) => (
                    <li
                        key={i}
                        style={{
                            display: 'flex', alignItems: 'flex-start', gap: '10px',
                            padding: '8px 0',
                            borderBottom: i < points.length - 1 ? '1px solid var(--border)' : 'none',
                            fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.55,
                            transition: 'color 0.3s, border-color 0.3s',
                        }}
                    >
                        <span style={{ color: 'var(--accent-light)', marginTop: '2px', flexShrink: 0 }}>{p.icon}</span>
                        {p.text}
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default function Introduction() {
    return (
        <section
            id="introduction"
            style={{
                padding: '90px 24px',
                maxWidth: '1200px',
                margin: '0 auto',
                transition: 'all 0.3s ease',
            }}
        >
            {/* Header */}
            <div style={{ marginBottom: '44px' }}>
                <SectionLabel>Who We Are</SectionLabel>
                <h2
                    style={{
                        fontSize: 'clamp(20px, 3.2vw, 32px)', fontWeight: 700,
                        color: 'var(--text-primary)',
                        margin: '0 0 10px', letterSpacing: '-0.022em',
                        transition: 'color 0.3s',
                    }}
                >
                    Built by Ethiopians. Proven by the US Government.
                </h2>
                <p
                    style={{
                        fontSize: '14px', color: 'var(--text-muted)',
                        maxWidth: '500px', margin: 0, lineHeight: 1.75,
                        transition: 'color 0.3s',
                    }}
                >
                    A unique partnership combining insider knowledge of Ethiopia's public sector
                    with Tyler Technologies' world-class government software platform.
                </p>
            </div>

            {/* Cards */}
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <InfoCard subtitle="Our Team" title="Ethiopian-Origin US Engineers" points={teamPoints} />
                <InfoCard subtitle="Our Partner" title="Tyler Technologies — Powering Government" points={tylerPoints} />
            </div>

            {/* Stats row */}
            <div
                style={{
                    display: 'flex',
                    gap: '1px',
                    marginTop: '16px',
                    background: 'var(--border)',
                    borderRadius: '13px',
                    overflow: 'hidden',
                    border: '1px solid var(--border)',
                    transition: 'border-color 0.3s',
                }}
            >
                {[
                    { value: '97%', label: 'US Government Agencies Served' },
                    { value: '20+', label: 'Tyler Product Lines' },
                    { value: 'FedRAMP', label: 'Certified & NIST Compliant' },
                    { value: '5+', label: 'Federal Clients (DHS, DOJ, IRS…)' },
                ].map((s, i) => (
                    <div
                        key={i}
                        style={{
                            flex: 1, padding: '22px 16px', textAlign: 'center',
                            background: 'var(--stat-bg)',
                            borderRight: i < 3 ? '1px solid var(--stat-border)' : 'none',
                            transition: 'background 0.3s',
                        }}
                    >
                        <div
                            style={{
                                fontSize: '22px', fontWeight: 700,
                                color: 'var(--text-primary)',
                                letterSpacing: '-0.02em',
                                transition: 'color 0.3s',
                            }}
                        >
                            {s.value}
                        </div>
                        <div
                            style={{
                                fontSize: '11px', color: 'var(--text-faint)',
                                marginTop: '4px', lineHeight: 1.4,
                                transition: 'color 0.3s',
                            }}
                        >
                            {s.label}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}
