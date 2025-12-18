export const GrainEffect = () => {
    return (
        <div
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                zIndex: 9999,
                overflow: 'hidden',
            }}
        >
            <svg
                className="opacity-20 mix-blend-overlay"
                xmlns="http://www.w3.org/2000/svg"
                version="1.1"
                xmlnsXlink="http://www.w3.org/1999/xlink"
                width="100%"
                height="100%"
            >
                <defs>
                    <filter id="grain">
                        <feTurbulence
                            type="fractalNoise"
                            baseFrequency="0.60"
                            numOctaves="1"
                            stitchTiles="stitch"
                        />
                    </filter>
                </defs>
                <rect width="100%" height="100%" filter="url(#grain)" />
            </svg>
        </div>
    )
}
