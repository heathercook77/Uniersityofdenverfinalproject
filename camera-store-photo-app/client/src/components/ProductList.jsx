import React, { useEffect, useState } from 'react';

export default function ProductList({ apiBase }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch(`${apiBase}/api/products`)
      .then((res) => res.json())
      .then(setProducts)
      .catch((err) => console.error('Error fetching products', err));
  }, [apiBase]);

  if (!products.length) {
    return <p>No products loaded yet. Add some rows to the products table.</p>;
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
        gap: '1rem'
      }}
    >
      {products.map((product) => (
        <article
          key={product.product_id}
          style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '0.5rem'
          }}
        >
          {product.image_url && (
            <img
              src={product.image_url}
              alt={product.name}
              style={{ width: '100%', borderRadius: '4px', objectFit: 'cover', maxHeight: '180px' }}
            />
          )}
          <h3 style={{ marginTop: '0.5rem' }}>{product.name}</h3>
          <p style={{ fontSize: '0.9rem', color: '#555' }}>{product.brand}</p>
          <p style={{ fontWeight: 'bold' }}>${Number(product.price).toFixed(2)}</p>
        </article>
      ))}
    </div>
  );
}