import React, { useState } from "react";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.navbar}>
      <div className={styles.inner}>
        {/* Left: Logo */}
        <div className={styles.logo}>
          <span className={styles.logoIcon}>⦿</span>
          <span className={styles.logoText}>E-Comm</span>
        </div>

        {/* Hamburger for mobile */}
        <div
          className={styles.hamburger}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        {/* Center: Navigation */}
        <nav
          className={`${styles.navLinks} ${menuOpen ? styles.active : ""}`}
        >
          <a href="#">Home</a>
          <a href="#">Bag</a>
          <a href="#">Sneakers</a>
          <a href="#">Belt</a>
          <a href="#">Contact</a>
        </nav>

        {/* Right: Cart */}
        <div className={styles.cart}>
          <span className={styles.cartIcon}>🛒</span>
          <span>Items $0.00</span>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
