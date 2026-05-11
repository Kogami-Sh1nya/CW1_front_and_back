export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="product-card">
      {product.imageUrl && <img src={product.imageUrl} alt={product.title} className="product-img" />}
      <div className="product-info">
        <h3>{product.title}</h3>
        <p className="category">{product.category}</p>
        <p className="desc">{product.description}</p>
        <div className="details">
          <span className="price">{product.price} ₽</span>
          <span className="stock">Остаток: {product.stock} шт.</span>
          <span className="rating">⭐ {product.rating}</span>
        </div>
        <div className="actions">
          <button onClick={() => onEdit(product)}> Редактировать</button>
          <button onClick={() => onDelete(product.id)}> Удалить</button>
        </div>
      </div>
    </div>
  );
}