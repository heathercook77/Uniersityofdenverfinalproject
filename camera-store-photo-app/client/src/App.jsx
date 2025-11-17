import React, { useEffect, useState } from 'react';
import PhotoUpload from './components/PhotoUpload.jsx';
import PhotoGallery from './components/PhotoGallery.jsx';
import ProductList from './components/ProductList.jsx';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000';

export default function App() {
  const [health, setHealth] = useState(null);

  useEffect(() => {
    fetch(`${API_BASE}/api/health`)
      .then((res) => res.json())
      .then(setHealth)
      .catch(() => setHealth({ status: 'error' }));
  }, []);

  return (
    <div style={{ fontFamily: 'system-ui, sans-serif', padding: '1.5rem', maxWidth: '1100px', margin: '0 auto' }}>
      <header style={{ marginBottom: '1.5rem' }}>
        <h1>Camera Store and Photography Gallery</h1>
        <p>
          Browse camera products and upload your own photography photos to the gallery.
        </p>
        {health && (
          <p>
            API status: <strong>{health.status}</strong>
          </p>
        )}
      </header>

      <main style={{ display: 'grid', gap: '2rem', gridTemplateColumns: '2fr 1.5fr' }}>
        <section>
          <h2>Featured Camera Products</h2>
          <ProductList apiBase={API_BASE} />
        </section>

        <section>
          <h2>Upload Your Photography</h2>
          <PhotoUpload apiBase={API_BASE} />
        </section>
      </main>

      <section style={{ marginTop: '2rem' }}>
        <h2>Photo Gallery</h2>
        <PhotoGallery apiBase={API_BASE} />
      </section>
    </div>
  );
}