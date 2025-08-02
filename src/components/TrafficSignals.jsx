import React, { useEffect, useState } from 'react'
import useTrafficSignal from '../hooks/usetrafficsignal';

const TrafficSignals = () => {
  const { currentLight, lights, remaining } = useTrafficSignal();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: '#ffffff',
      }}
    >
      <div
        style={{
          background: '#23272f',
          borderRadius: '24px',
          padding: '40px 32px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          minWidth: '120px',
        }}
      >
        <h3 style={{ color: '#fff', marginBottom: '32px', letterSpacing: '2px' }}>Traffic Light</h3>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
          {lights.map((light) => (
            <div
              key={light}
              className={`light ${light} ${currentLight === light ? 'active' : ''}`}
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: light,
                opacity: currentLight === light ? 1 : 0.35,
                border: currentLight === light ? '3px solid #fff' : '1.5px solid #444',
                boxShadow: currentLight === light ? `0 0 16px 4px ${light}` : 'none',
                transition: 'all 0.3s',
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#fff',
                fontWeight: 'bold',
                fontSize: '1.1rem',
              }}
            >
              {currentLight === light && (
                <span style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  color: '#fff',
                  fontWeight: 'bold',
                  fontSize: '1.1rem',
                  textShadow: '0 0 8px #000',
                }}>
                  {Math.ceil(remaining / 1000)}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TrafficSignals;