// src/pages/ThankYou.jsx
import React, { useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import "./ThankYou.css";

export default function ThankYou() {
  const location = useLocation();
  const navigate = useNavigate();

  const order = location.state?.order ?? null;

  useEffect(() => {
    if (!order) {
      const t = setTimeout(() => navigate("/", { replace: true }), 250);
      return () => clearTimeout(t);
    }
  }, [order, navigate]);

  if (!order) return null;

  return (
    <div className="checkout-page">
      <div className="thankyou-box">
        <h2>Thank You! 🎉</h2>
        <p>Your order <strong>#{order._id}</strong> has been successfully placed!</p>
        <div className="order-summary-brief">
          <p><strong>Name:</strong> {order.shippingAddress?.firstName} {order.shippingAddress?.lastName}</p>
          <p><strong>Phone:</strong> {order.contact?.phone}</p>
          <p><strong>Total:</strong> ₹{order.total}</p>
        </div>
        <p>We will contact you soon to confirm delivery.  
           <Link to="/">Go back to Home</Link>.
        </p>
      </div>
    </div>
  );
}
