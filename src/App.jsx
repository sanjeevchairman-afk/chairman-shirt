import React from "react";

const products = [ { id: 1, name: "Classic White Shirt", price: "₹1999", img: "https://picsum.photos/400/500?random=1" }, { id: 2, name: "Slim Fit Blue Shirt", price: "₹2199", img: "https://picsum.photos/400/500?random=2" }, { id: 3, name: "Formal Black Shirt", price: "₹2499", img: "https://picsum.photos/400/500?random=3" }, { id: 4, name: "Casual Linen Shirt", price: "₹1899", img: "https://picsum.photos/400/500?random=4" } ];

export default function Home() { return ( <div style={{ background: "#f5f5f5", color: "#222", fontFamily: "Arial, sans-serif" }}> {/* Navbar */} <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 32px", background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}> <div style={{ display: "flex", alignItems: "center", gap: "10px" }}> <img src="/logo.jpeg" alt="Chairman Logo" style={{ height: "40px" }} /> <h2 style={{ margin: 0 }}>Chairman</h2> </div> <div style={{ display: "flex", gap: "20px", fontSize: "14px" }}> <a href="#">Home</a> <a href="#brand">Brand</a> <a href="#shop">Shop</a> <a href="#contact">Contact</a> </div> </nav>

{/* Hero */}
  <section style={{ textAlign: "center", padding: "80px 20px", background: "#eaeaea" }}>
    <img src="/logo.jpeg" alt="Chairman Logo" style={{ height: "80px", marginBottom: "20px" }} />
    <p style={{ marginBottom: "20px" }}>Refined shirts for modern gentlemen</p>
  </section>

  {/* Brand Section */}
  <section id="brand" style={{ padding: "60px 20px", textAlign: "center", background: "#fff" }}>
    <h2>About Our Brand</h2>
    <p style={{ maxWidth: "700px", margin: "15px auto", lineHeight: "1.6" }}>
      Chairman is built on the idea of timeless elegance and everyday comfort. We focus on creating shirts that blend
      premium fabrics with modern tailoring. Whether it's for business, casual wear, or special occasions, Chairman
      delivers a refined look that speaks confidence and class.
    </p>
    <p style={{ maxWidth: "700px", margin: "10px auto", color: "gray" }}>
      Designed with attention to detail. Made for those who lead.
    </p>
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

  {/* Contact */}
  <section id="contact" style={{ padding: "60px 20px", textAlign: "center" }}>
    <h2>Contact Us</h2>
    <p>Email: support@chairmanshirt.com</p>
    <p>Phone: +91 98765 43210</p>
  </section>

  {/* Footer */}
  <footer style={{ background: "black", color: "white", textAlign: "center", padding: "20px" }}>
    <img src="/logo.jpeg" alt="Chairman Logo" style={{ height: "40px", marginBottom: "10px" }} />
    <p>© 2026 Chairman Shirt. All rights reserved.</p>
  </footer>
</div>

); }