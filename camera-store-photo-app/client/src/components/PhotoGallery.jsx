import React, { useEffect, useState } from 'react';

export default function PhotoGallery({ apiBase }) {
  const [photos, setPhotos] = useState([]);

  useEffect(() => {
    fetch(`${apiBase}/api/photos`)
      .then((res) => res.json())
      .then(setPhotos)
      .catch((err) => console.error('Error fetching photos', err));
  }, [apiBase]);

  if (!photos.length) {
    return <p>No photos uploaded yet. Be the first to add one.</p>;
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '1rem'
      }}
    >
      {photos.map((photo) => (
        <article
          key={photo.photo_id}
          style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '0.5rem'
          }}
        >
          <img
            src={`${apiBase}${photo.filePath}`}
            alt={photo.title || 'Uploaded photo'}
            style={{ width: '100%', borderRadius: '4px', objectFit: 'cover', maxHeight: '200px' }}
          />
          <h3 style={{ marginTop: '0.5rem' }}>{photo.title || 'Untitled'}</h3>
          <p style={{ fontSize: '0.9rem', color: '#555' }}>
            Category: {photo.category}
          </p>
          {photo.description && (
            <p style={{ fontSize: '0.9rem' }}>{photo.description}</p>
          )}
        </article>
      ))}
    </div>
  );
}