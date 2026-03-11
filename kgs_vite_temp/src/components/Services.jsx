import { useState } from 'react'
import {
    Globe, Settings, Network, Search, BarChart3, Leaf,
    Building, Database, Key, Lock, ChevronDown, ChevronUp,
    CheckCircle2,
} from 'lucide-react'

const services = [
    {
        icon: <Globe size={16} />,
        title: 'Government Digital Services',
        tag: 'Core Platform',
        description: 'Serving 97% of US agencies across 20+ product lines — modernizing citizen experience and digital access for federal and regional governments.',
        bullets: [
            '97% of US government agencies trust Tyler',
            '20+ specialized product lines',
            'Citizen-first digital service delivery',
            'Cloud-native and on-premise options',
        ],
    },
    {
        icon: <Settings size={16} />,
        title: 'Configurable Case Management',
        tag: 'Low-Code',
        description: 'Data-first, low-code platform enabling rapid configuration of case workflows without heavy development cycles. PoC in weeks.',
        bullets: [
            'No-code/low-code workflow engine',
            'Rapid proof-of-concept (PoC) deployment',
            'Role-based access & audit trails',
            'Adaptable to Ethiopian administrative structure',
        ],
    },
    {
        icon: <Network size={16} />,
        title: 'Inter/Intra Agency Integrations',
        tag: 'Integration',
        description: 'Secure, standardized data sharing across federal and regional agencies — breaking silos while maintaining strict access controls.',
        bullets: [
            'Secure API-based integration layer',
            'Real-time data exchange between agencies',
            'Unified identity and access management',
            'Compliant with data sovereignty requirements',
        ],
    },
    {
        icon: <Search size={16} />,
        title: 'Investigations, Audit & Counsel',
        tag: 'Governance',
        description: 'End-to-end tracking of evidence, audit processes, and background investigations — built for accountability and oversight.',
        bullets: [
            'Digital evidence chain-of-custody',
            'IG investigations & background checks',
            'Audit trail and compliance reporting',
            'Used by DHS, DOJ, and federal OIGs',
        ],
    },
    {
        icon: <Database size={16} />,
        title: 'ERP Solutions',
        tag: 'Finance & HR',
        description: 'Integrated financials, HR, and asset management — breaking operational silos across Ethiopian government entities.',
        bullets: [
            'Budget planning and financial management',
            'Human resource & payroll systems',
            'Asset lifecycle management',
            'Works across ministry-level entities',
        ],
    },
    {
        icon: <Lock size={16} />,
        title: 'Regulatory Services',
        tag: 'Licensing',
        description: 'Streamlined licensing, inspections, and enforcement workflows — enabling transparent, efficient regulatory operations.',
        bullets: [
            'Licensing and permit management',
            'Inspection scheduling and reporting',
            'Enforcement case tracking',
            'Online citizen self-service portals',
        ],
    },
    {
        icon: <Leaf size={16} />,
        title: 'Parks & Recreation',
        tag: 'Civic',
        description: 'Cloud-based reservation and facility management platform for parks, cultural venues, and recreational spaces.',
        bullets: [
            'Online reservations and scheduling',
            'Facility and inventory management',
            'Payment processing integration',
            'Mobile-ready citizen interface',
        ],
    },
    {
        icon: <Building size={16} />,
        title: 'Civic Services',
        tag: 'Civic',
        description: 'Planning, permitting, and asset request management — enabling city and municipal governments to serve citizens faster.',
        bullets: [
            'Digital planning and permitting',
            'Asset request workflows',
            'GIS-integrated property data',
            'Reduces processing time by 60%+',
        ],
    },
    {
        icon: <BarChart3 size={16} />,
        title: 'Data & Insights',
        tag: 'Analytics',
        description: 'Real-time dashboards and analytics tailored for Ethiopian city populations, policy planning, and government performance.',
        bullets: [
            'Executive dashboards and KPIs',
            'Ethiopia city population analytics',
            'Predictive policy modeling',
            'Secure, role-based data access',
        ],
    },
    {
        icon: <Globe size={16} />,
        title: 'Hosting & Data Sovereignty',
        tag: 'Infrastructure',
        description: 'Ethio Telecom cloud partnership with AES-256 encryption — keeping Ethiopian government data within national borders.',
        bullets: [
            'Ethio Telecom cloud deployment',
            'AES-256 at-rest and in-transit encryption',
            'Data residency within Ethiopia',
            'FedRAMP-grade hosting options',
        ],
    },
    {
        icon: <Key size={16} />,
        title: 'Cryptography & PKI Integration',
        tag: 'Security',
        description: "Integration with Ethiopia's national PKI (rootca.gov.et) — establishing digital trust, e-signatures, and phased cryptographic infrastructure.",
        bullets: [
            'Integration with rootca.gov.et national PKI',
            'Digital signatures for government documents',
            'Phased PKI rollout roadmap',
            'Compliant with international cryptographic standards',
        ],
    },
]

function ServiceCard({ service }) {
    const [expanded, setExpanded] = useState(false)

    return (
        <div
            style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border)',
                borderRadius: '13px',
                overflow: 'hidden',
                transition: 'border-color 0.25s, box-shadow 0.25s, background 0.3s',
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = 'var(--border-hover)'
                e.currentTarget.style.boxShadow = '0 4px 24px rgba(59,130,246,0.07)'
                e.currentTarget.style.background = 'var(--bg-card-hover)'
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = 'var(--border)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.background = 'var(--bg-card)'
            }}
        >
            <button
                onClick={() => setExpanded(!expanded)}
                style={{
                    width: '100%', background: 'none', border: 'none',
                    cursor: 'pointer', padding: '17px 20px',
                    display: 'flex', alignItems: 'center', gap: '13px', textAlign: 'left',
                }}
                aria-expanded={expanded}
            >
                {/* Icon */}
                <div
                    style={{
                        width: '36px', height: '36px', borderRadius: '9px',
                        background: 'var(--accent-bg)',
                        border: '1px solid var(--border-accent)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--accent-light)', flexShrink: 0,
                        transition: 'all 0.3s',
                    }}
                >
                    {service.icon}
                </div>

                {/* Title + tag */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)', transition: 'color 0.3s' }}>
                            {service.title}
                        </span>
                        <span
                            style={{
                                fontSize: '10px', fontWeight: 600, letterSpacing: '0.07em',
                                color: 'var(--accent-light)',
                                background: 'var(--accent-bg)',
                                border: '1px solid var(--border-accent)',
                                borderRadius: '4px', padding: '2px 7px',
                                textTransform: 'uppercase', transition: 'all 0.3s',
                            }}
                        >
                            {service.tag}
                        </span>
                    </div>
                    {!expanded && (
                        <p style={{ margin: '3px 0 0', fontSize: '12px', color: 'var(--text-faint)', lineHeight: 1.55, transition: 'color 0.3s' }}>
                            {service.description.slice(0, 95)}…
                        </p>
                    )}
                </div>

                {/* Chevron */}
                <span style={{ color: 'var(--text-faint)', flexShrink: 0, transition: 'color 0.3s' }}>
                    {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                </span>
            </button>

            {/* Expanded */}
            {expanded && (
                <div style={{ padding: '0 20px 20px', borderTop: '1px solid var(--border)' }}>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.75, margin: '15px 0 13px', transition: 'color 0.3s' }}>
                        {service.description}
                    </p>
                    <ul style={{ margin: 0, padding: 0, listStyle: 'none' }}>
                        {service.bullets.map((b, i) => (
                            <li
                                key={i}
                                style={{
                                    display: 'flex', alignItems: 'flex-start', gap: '9px',
                                    fontSize: '12px', color: 'var(--text-muted)', padding: '5px 0',
                                    transition: 'color 0.3s',
                                }}
                            >
                                <CheckCircle2 size={12} style={{ color: 'var(--eth-green)', marginTop: '2px', flexShrink: 0 }} />
                                {b}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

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

export default function Services() {
    return (
        <section
            id="services"
            style={{
                padding: '90px 24px',
                background: 'var(--section-alt-bg)',
                borderTop: '1px solid var(--section-border)',
                borderBottom: '1px solid var(--section-border)',
                transition: 'background 0.3s ease, border-color 0.3s',
            }}
        >
            <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
                {/* Header */}
                <div style={{ marginBottom: '38px' }}>
                    <SectionLabel>Solutions</SectionLabel>
                    <h2
                        style={{
                            fontSize: 'clamp(20px, 3.2vw, 32px)', fontWeight: 700,
                            color: 'var(--text-primary)',
                            margin: '0 0 10px', letterSpacing: '-0.022em',
                            transition: 'color 0.3s',
                        }}
                    >
                        Government Software Suite
                    </h2>
                    <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '500px', margin: 0, lineHeight: 1.75, transition: 'color 0.3s' }}>
                        Eleven specialized modules covering every dimension of modern government operations —
                        each configurable for Ethiopia's unique context.
                    </p>
                </div>

                {/* Grid */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '10px' }}>
                    {services.map((s, i) => (
                        <ServiceCard key={i} service={s} />
                    ))}
                </div>
            </div>
        </section>
    )
}
