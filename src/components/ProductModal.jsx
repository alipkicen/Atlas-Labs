import React, { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';

export default function ProductModal({ product, onClose }) {
  const lenis = useLenis();
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
      lenis?.stop();
      closeBtnRef.current?.focus();
    }

    return () => {
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [product, lenis]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && product) {
        onClose();
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div 
      className={`p-modal-overlay ${product ? 'open' : ''}`} 
      id="pModalOverlay" 
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div 
        className="p-modal" 
        id="pModal" 
        role="dialog" 
        aria-modal="true"
        style={{ '--pc': product.color || 'var(--accent)' }}
      >
        <button 
          className="p-modal-close" 
          id="pModalClose" 
          aria-label="Close" 
          onClick={onClose}
          ref={closeBtnRef}
        >
          &times;
        </button>
        <div className="p-modal-img">
          <img id="pModalImg" src={product.image} alt={product.tag || product.name} />
        </div>
        <div className="p-modal-body">
          <p className="p-modal-cat" id="pModalCat" style={{ color: product.color || '' }}>
            {product.tag}
          </p>
          <h3 
            className="p-modal-name" 
            id="pModalName"
            dangerouslySetInnerHTML={{ __html: product.name }}
          />
          <p className="p-modal-desc" id="pModalDesc">
            {product.desc}
          </p>
          <div className="p-modal-meta" id="pModalMeta">
            {(product.meta || []).map(([label, value], idx) => (
              <div className="p-modal-mi" key={idx}>
                <p className="p-modal-ml">{label}</p>
                <p className="p-modal-mv">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
