
import React, { useState } from 'react';
import Button from '../components/atoms/Button';

const Home: React.FC = () => {
  const [catUrl, setCatUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchCat = async () => {
    setLoading(true);
    try {
      const res = await fetch('https://api.thecatapi.com/v1/images/search');
      const data = await res.json();
      if (data && data[0] && data[0].url) {
        setCatUrl(data[0].url);
      }
    } catch (e) {
      setCatUrl(null);
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '24px',
        boxSizing: 'border-box',
      }}
    >
      <h1
        style={{
          fontSize: 'clamp(1.5rem, 5vw, 2.5rem)',
          marginBottom: '24px',
          textAlign: 'center',
        }}
      >
        Spindle × Atomic Design ボタン
      </h1>
      <Button onClick={fetchCat}>
        {loading ? '読み込み中...' : '猫画像を表示'}
      </Button>
      {catUrl && (
        <div
          style={{
            marginTop: '32px',
            width: '100%',
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <img
            src={catUrl}
            alt="Cat"
            style={{
              maxWidth: '100%',
              maxHeight: '400px',
              borderRadius: '16px',
              boxShadow: '0 2px 16px rgba(0,0,0,0.12)',
              objectFit: 'cover',
            }}
          />
        </div>
      )}
    </div>
  );
};

export default Home;
