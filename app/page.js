'use client';

import { useRef } from 'react';

export default function Home() {
  const oils = [
    { name: 'Onion Oil', color: '#8B4513', gradient: 'linear-gradient(135deg, #8B4513 0%, #A0522D 100%)' },
    { name: 'Coconut Oil', color: '#F5F5DC', gradient: 'linear-gradient(135deg, #F5F5DC 0%, #FFFACD 100%)' },
    { name: 'Rosemary Oil', color: '#2E8B57', gradient: 'linear-gradient(135deg, #2E8B57 0%, #3CB371 100%)' },
    { name: 'Argan Oil', color: '#DAA520', gradient: 'linear-gradient(135deg, #DAA520 0%, #FFD700 100%)' },
    { name: 'Amla Oil', color: '#556B2F', gradient: 'linear-gradient(135deg, #556B2F 0%, #6B8E23 100%)' }
  ];

  const downloadImage = (canvasId, fileName) => {
    const canvas = document.getElementById(canvasId);
    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL();
    link.click();
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '40px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
        <h1 style={{
          textAlign: 'center',
          color: 'white',
          fontSize: '48px',
          marginBottom: '20px',
          textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
        }}>
          Hair Oil Collection
        </h1>
        <p style={{
          textAlign: 'center',
          color: 'white',
          fontSize: '18px',
          marginBottom: '40px',
          opacity: 0.9
        }}>
          Premium natural hair oils for healthy, beautiful hair
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '30px',
          marginBottom: '40px'
        }}>
          {oils.map((oil, index) => (
            <div key={index} style={{
              background: 'white',
              borderRadius: '20px',
              padding: '30px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center'
            }}>
              <canvas
                id={`canvas-${index}`}
                ref={(canvas) => {
                  if (canvas) {
                    const ctx = canvas.getContext('2d');
                    canvas.width = 400;
                    canvas.height = 600;

                    // Clear canvas
                    ctx.clearRect(0, 0, 400, 600);

                    // Draw bottle shadow
                    ctx.fillStyle = 'rgba(0,0,0,0.1)';
                    ctx.beginPath();
                    ctx.ellipse(200, 560, 80, 20, 0, 0, Math.PI * 2);
                    ctx.fill();

                    // Draw bottle body
                    const gradient = ctx.createLinearGradient(0, 0, 0, 600);
                    const colors = oil.gradient.match(/#[0-9A-Fa-f]{6}/g);
                    if (colors && colors.length >= 2) {
                      gradient.addColorStop(0, colors[0]);
                      gradient.addColorStop(1, colors[1]);
                    } else {
                      gradient.addColorStop(0, oil.color);
                      gradient.addColorStop(1, oil.color);
                    }
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.roundRect(100, 150, 200, 380, 20);
                    ctx.fill();

                    // Add glass shine effect
                    const shine = ctx.createLinearGradient(100, 150, 180, 150);
                    shine.addColorStop(0, 'rgba(255,255,255,0.3)');
                    shine.addColorStop(1, 'rgba(255,255,255,0)');
                    ctx.fillStyle = shine;
                    ctx.fillRect(110, 160, 40, 360);

                    // Draw bottle neck
                    ctx.fillStyle = gradient;
                    ctx.fillRect(160, 100, 80, 60);

                    // Draw bottle cap
                    ctx.fillStyle = '#2C3E50';
                    ctx.beginPath();
                    ctx.roundRect(150, 60, 100, 50, [10, 10, 5, 5]);
                    ctx.fill();

                    // Cap highlight
                    ctx.fillStyle = 'rgba(255,255,255,0.2)';
                    ctx.fillRect(155, 65, 90, 15);

                    // Draw label background
                    ctx.fillStyle = 'rgba(255,255,255,0.95)';
                    ctx.beginPath();
                    ctx.roundRect(120, 250, 160, 180, 10);
                    ctx.fill();

                    // Label border
                    ctx.strokeStyle = oil.color;
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.roundRect(120, 250, 160, 180, 10);
                    ctx.stroke();

                    // Draw decorative elements
                    ctx.fillStyle = oil.color;
                    ctx.beginPath();
                    ctx.arc(200, 280, 8, 0, Math.PI * 2);
                    ctx.fill();

                    // Draw oil name
                    ctx.fillStyle = '#2C3E50';
                    ctx.font = 'bold 28px Arial';
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';

                    const words = oil.name.split(' ');
                    if (words.length === 2) {
                      ctx.fillText(words[0], 200, 330);
                      ctx.fillText(words[1], 200, 365);
                    } else {
                      ctx.fillText(oil.name, 200, 350);
                    }

                    // Draw "100% Natural" text
                    ctx.font = '14px Arial';
                    ctx.fillStyle = oil.color;
                    ctx.fillText('100% NATURAL', 200, 400);

                    // Draw volume
                    ctx.font = '12px Arial';
                    ctx.fillStyle = '#666';
                    ctx.fillText('50ml / 1.7 fl oz', 200, 415);
                  }
                }}
                style={{
                  width: '100%',
                  maxWidth: '280px',
                  height: 'auto',
                  marginBottom: '20px'
                }}
              />
              <h3 style={{
                margin: '10px 0',
                color: '#2C3E50',
                fontSize: '24px'
              }}>
                {oil.name}
              </h3>
              <button
                onClick={() => downloadImage(`canvas-${index}`, `${oil.name.toLowerCase().replace(' ', '-')}.png`)}
                style={{
                  padding: '12px 30px',
                  background: oil.gradient,
                  color: oil.color === '#F5F5DC' ? '#333' : 'white',
                  border: 'none',
                  borderRadius: '25px',
                  fontSize: '16px',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  marginTop: '10px',
                  boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
                  transition: 'transform 0.2s'
                }}
                onMouseOver={(e) => e.target.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
              >
                Download Image
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
