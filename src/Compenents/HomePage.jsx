
import React from "react";
import "./HomePage.css";

const categories = [
  { name: "Women", image: "/images/women.jpg" },
  { name: "Men", image: "/images/men.jpg" },
  { name: "Accessories", image: "/images/accessories.jpg" },
  { name: "Footwear", image: "/images/footwear.jpg" },
];

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="10.8" cy="10.8" r="7.3" />
      <path d="m16.2 16.2 5 5" />
    </svg>
  );
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2 3h2l2.5 13h12L21 7H5" />
      <circle cx="9" cy="20" r="1.2" />
      <circle cx="18" cy="20" r="1.2" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <main className="store-home">

      {/* HEADER */}
      <header className="navbar">
        <a href="#home" className="logo">MyStore</a>

        <nav className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#categories">Shop</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="nav-icons">
          <button className="icon-button" aria-label="Search">
            <SearchIcon />
          </button>

          <button className="icon-button" aria-label="Shopping cart">
            <CartIcon />
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1>
            Shop Smarter.
            <br />
            Live Better.
          </h1>

          <p>Discover our latest collection.</p>

          <a href="#categories" className="shop-button">
            Shop Now
          </a>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section" id="categories">
        <h2>Shop by Category</h2>

        <div className="category-grid">
          {categories.map((category) => (
            <a
              href="#categories"
              className="category-card"
              key={category.name}
            >
              <div className="category-image">
                <img
                  src={category.image}
                  alt={category.name}
                />
              </div>

              <h3>{category.name}</h3>
            </a>
          ))}
        </div>
      </section>

    </main>
  );
}
