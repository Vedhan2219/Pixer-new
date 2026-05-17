import { Link } from "react-router-dom";
import { useCart } from "../context/usecart";

function ProductCard({ id, title, category, price, rating, image }) {
  const { addToCart } = useCart();

  return (
    <div className="pixer-product-card animate-fade-up">
      <div className="pixer-product-img">
        {image ? <img src={image} alt={title} /> : <span>{category}</span>}
        <div className="pixer-product-overlay">
          <Link to="/product-details" className="btn btn-light btn-sm">Quick View</Link>
        </div>
      </div>
      <div className="pixer-product-body">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="pixer-category-tag">{category}</span>
          <span className="pixer-rating">⭐ {rating || '4.8'}</span>
        </div>
        <h5 className="pixer-product-name">{title}</h5>
        <p className="pixer-product-desc">Premium digital product for developers and modern businesses.</p>
        <div className="pixer-product-bottom">
          <span className="pixer-price">{price}</span>
          <button className="btn btn-primary btn-sm" onClick={() => addToCart({ id, title, price, category, image })}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;