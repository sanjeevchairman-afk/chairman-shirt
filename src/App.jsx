import React from "react";

const products = [
  { id: 1, name: "Classic White Shirt", price: "₹1999", img: "https://picsum.photos/400/500?random=1" },
  { id: 2, name: "Slim Fit Blue Shirt", price: "₹2199", img: "https://picsum.photos/400/500?random=2" },
  { id: 3, name: "Formal Black Shirt", price: "₹2499", img: "https://picsum.photos/400/500?random=3" },
  { id: 4, name: "Casual Linen Shirt", price: "₹1899", img: "https://picsum.photos/400/500?random=4" }
];

export default function Home() {
  return (
    <div style={{ background: "#f5f5f5", color: "#222", fontFamily: "Arial, sans-serif" }}>
      {/* Navbar */}
      <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
        <img src="/logo.jpeg" alt="Chairman Logo" style={{ height: "40px" }} />
        <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}>
          <a href="#">Home</a>
          <a href="#shop">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section style={{ textAlign: "center", padding: "80px 20px", background: "#eaeaea" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>Elevate Your Style with Chairman</h1>
        <p style={{ marginBottom: "20px" }}>Premium shirts crafted for modern elegance</p>
        <button style={{ padding: "10px 20px", borderRadius: "20px", border: "none", background: "black", color: "white" }}>Shop Now</button>
      </section>

      {/* Products */}
      <section id="shop" style={{ padding: "60px 20px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Our Collection</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "20px" }}>
          {products.map((p) => (
            <div key={p.id} style={{ background: "#fff", borderRadius: "16px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)", overflow: "hidden" }}>
              <img src={p.img} alt={p.name} style={{ width: "100%" }} />
              <div style={{ padding: "15px" }}>
                <h3>{p.name}</h3>
                <p style={{ color: "gray" }}>{p.price}</p>
                <button style={{ marginTop: "10px", width: "100%", padding: "8px", background: "black", color: "white", border: "none", borderRadius: "10px" }}>Buy Now</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section id="about" style={{ padding: "60px 20px", background: "#eaeaea", textAlign: "center" }}>
        <h2>About Chairman</h2>
        <p style={{ maxWidth: "600px", margin: "10px auto" }}>
          Chairman represents elegance, comfort, and timeless fashion. Our shirts are crafted with premium fabrics.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "60px 20px", textAlign: "center" }}>
        <h2>Contact Us</h2>
        <p>Email: support@chairmanshirt.com</p>
        <p>Phone: +91 98765 43210</p>
      </section>

      {/* Footer */}
      <footer style={{ background: "black", color: "white", textAlign: "center", padding: "20px" }}>
        <p>© 2026 Chairman Shirt. All rights reserved.</p>
      </footer>
    </div>
  );
}
