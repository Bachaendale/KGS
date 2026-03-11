export default function Logo({ size = 32, showText = true, className = '' }) {
    return (
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }} className={className}>
            {/* Recreated Logo SVG */}
            <svg
                width={size}
                height={size}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                style={{ flexShrink: 0 }}
            >
                {/* Center Orange Circle */}
                <circle cx="50" cy="50" r="18" fill="#F97316" />

                {/* Four Blue Swirls */}
                <path
                    d="M 50,15 C 38,15 28,24 25,35 C 30,22 40,18 50,18 Z"
                    fill="#0263B0"
                    transform="rotate(0, 50, 50)"
                />
                <path
                    d="M 50,15 C 38,15 28,24 25,35 C 30,22 40,18 50,18 Z"
                    fill="#0263B0"
                    transform="rotate(90, 50, 50)"
                />
                <path
                    d="M 50,15 C 38,15 28,24 25,35 C 30,22 40,18 50,18 Z"
                    fill="#0263B0"
                    transform="rotate(180, 50, 50)"
                />
                <path
                    d="M 50,15 C 38,15 28,24 25,35 C 30,22 40,18 50,18 Z"
                    fill="#0263B0"
                    transform="rotate(270, 50, 50)"
                />

                {/* Thicker Outer Swirl Curves for that turbine look */}
                <path d="M 50,12 Q 22,12 15,35 Q 25,18 50,18 Z" fill="#0263B0" transform="rotate(0, 50, 50)" />
                <path d="M 50,12 Q 22,12 15,35 Q 25,18 50,18 Z" fill="#0263B0" transform="rotate(90, 50, 50)" />
                <path d="M 50,12 Q 22,12 15,35 Q 25,18 50,18 Z" fill="#0263B0" transform="rotate(180, 50, 50)" />
                <path d="M 50,12 Q 22,12 15,35 Q 25,18 50,18 Z" fill="#0263B0" transform="rotate(270, 50, 50)" />
            </svg>

            {/* Typography */}
            {showText && (
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <div
                        style={{
                            fontSize: size * 0.45,
                            fontWeight: 800,
                            fontFamily: 'system-ui, sans-serif',
                            lineHeight: 1.05,
                            color: 'var(--text-primary)',
                            letterSpacing: '0.04em',
                        }}
                    >
                        <span style={{ color: '#0263B0' }}>KINETIC</span>
                        <br />
                        <span style={{ color: '#0263B0' }}>GLOBAL</span>
                    </div>
                    <div
                        style={{
                            fontSize: size * 0.18,
                            fontWeight: 700,
                            color: '#0263B0',
                            letterSpacing: '0.06em',
                            marginTop: '2px',
                        }}
                    >
                        IT SOLUTIONS
                    </div>
                </div>
            )}
        </div>
    )
}
