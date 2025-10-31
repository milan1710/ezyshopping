// src/App.jsx
import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";
import { initAnalytics, trackEvent, contentForProduct } from "./lib/analytics";
import Footer from "./Components/Footer";
import AboutUs from "./pages/AboutUs";
import Contact from "./pages/Contact";
import TermsAndConditions from "./pages/TermsAndConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import ReturnPolicy from "./pages/ReturnPolicy";
import RefundPolicy from "./pages/RefundPolicy";

function AppContent() {
  const location = useLocation();

  useEffect(() => {
    // initialize both analytics
    initAnalytics();
  }, []);

  useEffect(() => {
    const path = location.pathname;
    trackEvent("page_view", { page_path: path });

    const product = location.state?.product;
    if (product) {
      trackEvent("ViewContent", contentForProduct(product));
    }

    if (path === "/checkout") {
      const cart = location.state?.cart;
      if (cart && Array.isArray(cart.items)) {
        const contents = cart.items.map((i) => ({
          id: String(i._id || i.sku || i.id || ""),
          quantity: i.qty || 1,
          item_price: Number(i.price || i.newPrice || 0),
        }));
        const value =
          cart.total ||
          contents.reduce((sum, c) => sum + c.item_price * c.quantity, 0);
        trackEvent("InitiateCheckout", {
          value,
          currency: "INR",
          contents,
          content_type: "product",
          content_ids: contents.map((c) => c.id),
        });
      } else {
        trackEvent("InitiateCheckout", { currency: "INR" });
      }
    }

    if (path.startsWith("/thankyou")) {
      const order = location.state?.order;
      if (order) {
        const contents = (order.items || []).map((it) => ({
          id: String(it.productId || it._id || it.sku || ""),
          quantity: it.qty || 1,
          item_price: Number(it.price || 0),
        }));
        const value =
          order.total ||
          contents.reduce((sum, c) => sum + c.item_price * c.quantity, 0);
        trackEvent("Purchase", {
          value,
          currency: "INR",
          order_id: String(order._id || order.id || ""),
          contents,
          content_type: "product",
          content_ids: contents.map((c) => c.id),
        });
      }
    }
  }, [location]);

  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thankyou" element={<ThankYou />} />
        <Route path="/thankyou/:id" element={<ThankYou />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/return" element={<ReturnPolicy />} />
        <Route path="/refund" element={<RefundPolicy />} />
      </Routes>
      <Footer/>
    </>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
