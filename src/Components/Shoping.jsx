import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Shoping.css";

function Shop() {
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [isAdding, setIsAdding] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [message, setMessage] = useState("");
  const [cartList, setCartList] = useState([]);

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("productList");
    if (saved) {
      return JSON.parse(saved).map((i) => ({
        ...i,
        quantity: 0,
        custom: i.custom || false,
      }));
    }
    return [];
  });

  const [newItem, setNewItem] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    specs: "",
    image: "",
    rating: "",
  });

  useEffect(() => {
    const toSave = items.map(({ quantity, ...rest }) => rest);
    localStorage.setItem("productList", JSON.stringify(toSave));
  }, [items]);

  const categories = ["All", ...new Set(items.map((i) => i.category))];
  const visibleItems = items.filter(
    (i) => categoryFilter === "All" || i.category === categoryFilter
  );

  const handleAddToCart = (item) => {
    if (item.quantity === 0) {
      alert("Please set a quantity before adding to cart!");
      return;
    }
    const exists = cartList.find((x) => x.id === item.id);
    if (exists) {
      setCartList(
        cartList.map((x) =>
          x.id === item.id ? { ...x, quantity: item.quantity } : x
        )
      );
    } else {
      setCartList([...cartList, { ...item }]);
    }
    setMessage(`${item.name} added to your cart!`);
    setTimeout(() => setMessage(""), 1800);
  };

  const incrementQty = (id) =>
    setItems(
      items.map((i) =>
        i.id === id
          ? { ...i, quantity: Math.min((i.quantity || 0) + 1, i.stock) }
          : i
      )
    );

  const decrementQty = (id) =>
    setItems(
      items.map((i) =>
        i.id === id
          ? { ...i, quantity: i.quantity > 0 ? i.quantity - 1 : 0 }
          : i
      )
    );

  const handleNewItem = () => {
    if (!newItem.name || !newItem.category || !newItem.price || !newItem.stock) {
      alert("Please complete all required fields!");
      return;
    }
    const newId = items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1;
    const parsed = parseFloat(newItem.rating);
    const validRating =
      !isNaN(parsed) && parsed >= 0 && parsed <= 5 ? parsed : 0;

    const updated = [
      ...items,
      { id: newId, ...newItem, quantity: 0, rating: validRating, custom: true },
    ];
    setItems(updated);
    setIsAdding(false);
    setNewItem({
      name: "",
      category: "",
      price: "",
      stock: "",
      description: "",
      specs: "",
      image: "",
      rating: "",
    });
  };

  const deleteItem = (id) => setItems(items.filter((i) => i.id !== id));

  const renderStars = (item) => {
    const filled = Math.floor(item.rating || 0);
    return (
      <div className="stars">
        {[...Array(5)].map((_, s) => (
          <span key={s} className={s < filled ? "star filled" : "star"}>
            ★
          </span>
        ))}
      </div>
    );
  };

  const cartTotal = cartList.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="shop-page">
      <header className="navbar">
        <h1 className="logo">Product selection</h1>
        <div className="nav-buttons">
          <button onClick={() => setIsAdding(!isAdding)} className="btn primary">
            {isAdding ? "Cancel" : "Add Product"}
          </button>
          <button onClick={() => setShowCart(true)} className="btn cart">
            Cart ({cartList.length})
          </button>
        </div>
      </header>

      {message && <div className="toast">{message}</div>}

      {/* Add Product Modal */}
      {isAdding && (
        <div className="modal">
          <div className="modal-content">
            <button className="close" onClick={() => setIsAdding(false)}>
              ×
            </button>
            <h2>Add Product</h2>
            {["name", "category", "price", "rating", "description", "specs", "stock", "image"].map(
              (field, index) => (
                <input
                  key={index}
                  type={field === "price" || field === "stock" ? "number" : "text"}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={newItem[field]}
                  onChange={(e) =>
                    setNewItem({ ...newItem, [field]: e.target.value })
                  }
                />
              )
            )}
            <button className="btn primary" onClick={handleNewItem}>
              Save Product
            </button>
          </div>
        </div>
      )}

      {/* Cart Modal */}
      {showCart && (
        <div className="modal">
          <div className="modal-content cart-box">
            <button className="close" onClick={() => setShowCart(false)}>
              ×
            </button>
            <h2>Your Cart</h2>
            {cartList.length === 0 ? (
              <p className="empty">Your cart is empty.</p>
            ) : (
              <>
                {cartList.map((item) => (
                  <div key={item.id} className="cart-item">
                    <span>{item.name}</span>
                    <span>Qty: {item.quantity}</span>
                    <span>₱{(item.price * item.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <hr />
                <h3>Total: ₱{cartTotal.toLocaleString()}</h3>
              </>
            )}
          </div>
        </div>
      )}

      <div className="filter-bar">
        <label>Category:</label>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          {categories.map((cat) => (
            <option key={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {visibleItems.length === 0 ? (
          <p className="no-products">No products available.</p>
        ) : (
          visibleItems.map((i) => (
            <div className="product-card" key={i.id}>
              <button className="delete" onClick={() => deleteItem(i.id)}>
                ×
              </button>
              <Link
                to={`/details/${i.id}`}
                style={{ textDecoration: "none", color: "inherit" }}
              >
                {i.image && <img src={i.image} alt={i.name} />}
                <h3>{i.name}</h3>
                {renderStars(i)}
                <p className="price">₱{i.price.toLocaleString()}</p>
              </Link>
              <p className="stock">Stock: {i.stock}</p>
              {i.stock < 5 && <p className="low-stock">⚠️ Low Stock</p>}
              <div className="qty-control">
                <button onClick={() => decrementQty(i.id)}>-</button>
                <span>{i.quantity}</span>
                <button onClick={() => incrementQty(i.id)}>+</button>
              </div>
              <button className="btn add" onClick={() => handleAddToCart(i)}>
                Add to Cart
              </button>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Shop;
