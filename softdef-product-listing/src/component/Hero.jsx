import React from "react";
import styles from "./hero.module.css";

const HeroSection = () => {
    return (
        <section className={styles.hero}>
            <div className={styles.container}>

                {/* Left: Filters Panel */}
                <aside className={styles.sidebar}>
                    <h3 className={styles.sectionTitle}>Hot Deals</h3>
                    <ul className={styles.list}>
                        <li>Nike <span>2</span></li>
                        <li>Airmax <span>48</span></li>
                        <li>Nike <span>15</span></li>
                        <li>Adidas <span>23</span></li>
                        <li>Vans <span>25</span></li>
                        <li>All Stars <span>45</span></li>
                    </ul>

                    <h3 className={styles.sectionTitle}>Prices</h3>
                    <input type="range" min="10" max="200" className={styles.slider} />
                    <p className={styles.rangeText}>Range: $13.99 - $25.99</p>

                    <h3 className={styles.sectionTitle}>Color</h3>
                    <div className={styles.colorFilters}>
                        <span className={styles.color} style={{ background: "blue" }}></span>
                        <span className={styles.color} style={{ background: "red" }}></span>
                        <span className={styles.color} style={{ background: "yellow" }}></span>
                        <span className={styles.color} style={{ background: "pink" }}></span>
                        <span className={styles.color} style={{ background: "green" }}></span>
                        <span className={styles.color} style={{ background: "black" }}></span>
                    </div>

                    <h3 className={styles.sectionTitle}>Brand</h3>
                    <ul className={styles.list}>
                        <li>Nike <span>99</span></li>
                        <li>Adidas <span>99</span></li>
                        <li>Siemens <span>99</span></li>
                    </ul>
                </aside>

                {/* Right: Carousel + Product Grid */}
                <main className={styles.main}>
                    {/* Carousel banner */}
                    <div className={styles.banner}>
                        <div className={styles.bannerContent}>
                            <h2>Adidas Men Running Sneakers</h2>
                            <p>Performance and design. Taken right to the edge.</p>
                            <a href="#" className={styles.shopNow}>Shop Now</a>
                        </div>
                        <div className={styles.bannerImage}>
                            <img
                                src="./public/images/casual shoes.webp"
                                alt="Sneaker"
                            />
                        </div>
                    </div>

                    {/* Product grid */}
                    <div className={styles.products}>
                        {[
                            "/images/Home & ferniture.webp",
                            "/images/Beuty,toy & more.webp",
                            "/images/electronics.webp",
                            "/images/fashion.webp",
                            "/images/Appliances.webp",
                            "/images/Home & ferniture.webp",
                        ].map((imgSrc, i) => (
                            <div key={i} className={styles.card}>
                                <span className={styles.hot}>HOT</span>
                                <img
                                    src={imgSrc}
                                    alt={`Product ${i + 1}`}
                                    className={styles.productImg}
                                />
                                <h4 className={styles.productTitle}>Nike Air Max 270 React</h4>
                                <p className={styles.price}>
                                    $299.43 <span>$534.33</span> <span className={styles.off}>24% Off</span>
                                </p>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </section>
    );
};

export default HeroSection;
