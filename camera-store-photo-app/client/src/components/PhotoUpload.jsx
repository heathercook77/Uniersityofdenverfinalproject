import React, { useState } from 'react';

export default function PhotoUpload({ apiBase }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('portrait');
  const [description, setDescription] = useState('');
  const [photoFile, setPhotoFile] = useState(null);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!photoFile) {
      setStatus('Please select a photo to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('photo', photoFile);
    formData.append('title', title);
    formData.append('category', category);
    formData.append('description', description);

    try {
      setStatus('Uploading...');
      const res = await fetch(`${apiBase}/api/photos/upload`, {
        method: 'POST',
        body: formData
      });
      if (!res.ok) {
        throw new Error('Upload failed');
      }
      setStatus('Photo uploaded successfully.');
      setTitle('');
      setCategory('portrait');
      setDescription('');
      setPhotoFile(null);
      e.target.reset();
    } catch (err) {
      console.error(err);
      setStatus('There was an error uploading your photo.');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div style={{ marginBottom: '0.5rem' }}>
        <label>
          Title
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: '0.25rem' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '0.5rem' }}>
        <label>
          Category
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: '0.25rem' }}
          >
            <option value="portrait">Portrait</option>
            <option value="landscape">Landscape</option>
            <option value="wildlife">Wildlife</option>
            <option value="street">Street</option>
            <option value="astro">Astro</option>
            <option value="other">Other</option>
          </select>
        </label>
      </div>

      <div style={{ marginBottom: '0.5rem' }}>
        <label>
          Description
          <textarea
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={{ display: 'block', width: '100%', marginTop: '0.25rem' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '0.5rem' }}>
        <label>
          Photo file
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhotoFile(e.target.files[0] || null)}
            style={{ display: 'block', marginTop: '0.25rem' }}
          />
        </label>
      </div>

      <button type="submit">Upload Photo</button>

      {status && <p style={{ marginTop: '0.5rem' }}>{status}</p>}
    </form>
  );
}