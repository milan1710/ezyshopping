// src/pages/Checkout.jsx
import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../api";
import "./Checkout.css";

export default function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const passedProduct = location.state?.product ?? null;
  const passedQty = location.state?.qty ?? 1;

  const [items, setItems] = useState(() => {
    if (passedProduct) {
      return [{
        productId: passedProduct._id,
        title: passedProduct.title || passedProduct.name,
        price: passedProduct.price ?? passedProduct.newPrice ?? 0,
        qty: passedQty,
        image: Array.isArray(passedProduct.images)
          ? (passedProduct.images[0] || "")
          : (passedProduct.images || "")
      }];
    }
    return [];
  });

  const [phone, setPhone] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("");
  const [pincode, setPincode] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const subtotal = items.reduce((s, it) => s + (Number(it.price || 0) * Number(it.qty || 1)), 0);
  const shipping = subtotal > 0 ? 0 : 0;
  const total = subtotal + shipping;

  const validate = () => {
    if (!phone || phone.toString().length < 10) { setError("Please enter a valid 10-digit phone."); return false; }
    if (!firstName) { setError("Please enter first name."); return false; }
    if (!address) { setError("Please enter address."); return false; }
    if (!city) { setError("Please enter city."); return false; }
    if (!stateName) { setError("Please select state."); return false; }
    if (!pincode) { setError("Please enter PIN code."); return false; }
    if (!items.length) { setError("Cart is empty."); return false; }
    return true;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    if (!validate()) return;

    const payload = {
      contact: { phone },
      shippingAddress: { firstName, lastName, address, city, state: stateName, pincode },
      paymentMethod,
      items: items.map(i => ({
        productId: i.productId,
        title: i.title,
        price: i.price,
        qty: i.qty,
        image: i.image
      })),
      subtotal,
      shipping,
      total
    };

    try {
      setLoading(true);

      // ✅ Call the frontend-safe route
      const res = await api.post("/public-orders", payload);

      // Some axios setups return res.data, some return raw object — handle both
      const newOrder = res?.data ?? res;

      console.log("✅ CREATE ORDER RESPONSE:", newOrder);

      if (newOrder && newOrder._id) {
        navigate("/thankyou", { state: { order: newOrder } });
      } else {
        setError("Order placed but invalid response received from server.");
      }

    } catch (err) {
      console.error("Checkout error:", err);
      setError(err?.response?.data?.message || "Failed to place order. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <div className="checkout-wrapper">
        <form className="checkout-form" onSubmit={onSubmit}>
          <h2>Contact</h2>
          <label className="field">
            <span>Phone</span>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
              placeholder="10-digit phone"
            />
          </label>

          <h2>Shipping address</h2>
          <div className="name-row">
            <label className="field">
              <span>First name</span>
              <input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
            </label>
            <label className="field">
              <span>Last name</span>
              <input value={lastName} onChange={(e) => setLastName(e.target.value)} />
            </label>
          </div>

          <label className="field">
            <span>Address</span>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="House no, street"
            />
          </label>

          <div className="city-row">
            <label className="field small">
              <span>City</span>
              <input value={city} onChange={(e) => setCity(e.target.value)} />
            </label>

            <label className="field small">
              <span>State</span>
              <select value={stateName} onChange={(e) => setStateName(e.target.value)}>
                <option value="">Select state</option>
                <option>Gujarat</option>
                <option>Maharashtra</option>
                <option>Delhi</option>
                <option>Rajasthan</option>
                <option>Karnataka</option>
                <option>Tamil Nadu</option>
                <option>Other</option>
              </select>
            </label>

            <label className="field small">
              <span>PIN code</span>
              <input
                value={pincode}
                onChange={(e) => setPincode(e.target.value.replace(/\D/g, ""))}
              />
            </label>
          </div>

          <h2>Payment</h2>
          <div className="payment-options">
            <label className={`radio ${paymentMethod === "COD" ? "active" : ""}`}>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === "COD"}
                value="COD"
                onChange={() => setPaymentMethod("COD")}
              />
              <div><strong>Cash on Delivery (COD)</strong></div>
            </label>

            <label className={`radio ${paymentMethod === "ONLINE" ? "active disabled" : ""}`}>
              <input
                type="radio"
                name="payment"
                disabled
                value="ONLINE"
                onChange={() => setPaymentMethod("ONLINE")}
              />
              <div><strong>Online (coming soon)</strong></div>
            </label>
          </div>

          {error && <div className="form-error">{error}</div>}

          <button className="complete-btn" type="submit" disabled={loading}>
            {loading ? "Placing order..." : "Complete Order"}
          </button>
        </form>

        <aside className="checkout-summary">
          <div className="summary-box">
            <h3>Order Summary</h3>

            {items.map((it, idx) => (
              <div key={idx} className="summary-item">
                <img
                  src={
                    it.image
                      ? (it.image.startsWith("http")
                        ? it.image
                        : `${(import.meta.env.VITE_API_BASEURL || "http://localhost:5000")}/${it.image.replace(/^\//, "")}`)
                      : ""
                  }
                  alt={it.title}
                />
                <div className="si-info">
                  <div className="si-title">{it.title}</div>
                  <div className="si-qty">Qty: {it.qty}</div>
                </div>
                <div className="si-price">₹{(it.price * it.qty).toFixed(2)}</div>
              </div>
            ))}

            <div className="summary-row"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shipping === 0 ? "Free" : `₹${shipping.toFixed(2)}`}</span></div>
            <div className="summary-row total"><span>Total</span><span>₹{total.toFixed(2)}</span></div>
          </div>
        </aside>
      </div>
    </div>
  );
}
