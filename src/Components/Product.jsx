import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./Product.css";

function ProductDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    const storedList = JSON.parse(localStorage.getItem("productList")) || [];
    const target = storedList.find((prod) => Number(prod.id) === Number(id));
    setItem(target || null);
  }, [id]);

  const showStars = (rate) => {
    const maxStars = 5;
    const filled = Math.round(Number(rate));
    return Array.from({ length: maxStars }, (_, i) => (
      <span key={i} className={`star ${i < filled ? "filled" : "empty"}`}>
        ★
      </span>
    ));
  };

  if (!item) {
    return (
      <section className="details-container">
        <h2>⚠️ Product not available</h2>
        <Link to="/" className="back-btn">
          ← Return to Products
        </Link>
      </section>
    );
  }

  return (
    <div className="details-container">
      <div className="info-box">
        {item.image && (
          <img src={item.image} alt={item.name} className="details-img" />
        )}

        <div className="info-content">
          <h2 className="prod-title">{item.name}</h2>

          <p>
            <strong>Price:</strong> ₱{Number(item.price).toLocaleString()}
          </p>

          <p className="rating-line">
            <strong>Rating:</strong> {showStars(item.rating)}
          </p>

          <p>
            <strong>Category:</strong> {item.category}
          </p>

          {item.specs && (
            <p>
              <strong>Specs:</strong> {item.specs}
            </p>
          )}

          {item.description && (
            <p>
              <strong>Details:</strong> {item.description}
            </p>
          )}

          <p>
            <strong>Stock:</strong> {item.stock}
          </p>

          <Link to="/" className="back-btn">
            ← Go Back
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
