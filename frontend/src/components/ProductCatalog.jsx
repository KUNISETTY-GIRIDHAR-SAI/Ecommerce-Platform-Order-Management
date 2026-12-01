import React from 'react';

export default function ProductCatalog({ products, categories, selectedCategory, onCategoryChange, searchQuery, onSearchChange, onAddToCart }) {
  return (
    <section className="catalog-section">
      <div className="catalog-controls">
        <input
          type="text"
          className="search-input"
          placeholder="Search products or SKU..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <div className="category-pills">
          <button
            className={`pill ${selectedCategory === '' ? 'active' : ''}`}
            onClick={() => onCategoryChange('')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              className={`pill ${selectedCategory === cat.slug ? 'active' : ''}`}
              onClick={() => onCategoryChange(cat.slug)}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-badge">{product.category_name}</div>
            <h3 className="product-title">{product.name}</h3>
            <p className="product-sku">SKU: {product.sku}</p>
            <p className="product-desc">{product.description}</p>
            <div className="product-footer">
              <div>
                <span className="product-price">${Number(product.price).toFixed(2)}</span>
                <span className="product-stock">{product.stock_quantity} in stock</span>
              </div>
              <button
                className="btn-primary"
                disabled={product.stock_quantity === 0}
                onClick={() => onAddToCart(product.id)}
              >
                {product.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
