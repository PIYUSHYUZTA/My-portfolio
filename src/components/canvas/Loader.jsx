import React from 'react'
import { Html, useProgress } from '@react-three/drei'

export const Loader = () => {
    const { progress } = useProgress()
    return (
        <Html center>
            <div style={{ color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                    width: '40px',
                    height: '40px',
                    border: '4px solid #333',
                    borderTop: '4px solid #3b82f6',
                    borderRadius: '50%',
                    animation: 'spin 1s linear infinite'
                }}></div>
                <p style={{ marginTop: '10px', fontSize: '0.8rem', letterSpacing: '2px' }}>{progress.toFixed(0)}%</p>
                <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
            </div>
        </Html>
    )
}
