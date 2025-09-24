import React from "react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerTop}>
        {/* Left section - Logo & description */}
        <div className={styles.footerBrand}>
          <h2 className={styles.logo}>E-Comm</h2>
          <p className={styles.desc}>
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry. Lorem Ipsum has been the industry's standard dummy text
            ever since the 1500s.
          </p>
        </div>

        {/* Middle sections */}
        <div className={styles.footerLinks}>
          <h4>Information</h4>
          <ul>
            <li>About Us</li>
            <li>Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className={styles.footerLinks}>
          <h4>Service</h4>
          <ul>
            <li>About Us</li>
            <li>Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className={styles.footerLinks}>
          <h4>My Account</h4>
          <ul>
            <li>About Us</li>
            <li>Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div className={styles.footerLinks}>
          <h4>Our Offers</h4>
          <ul>
            <li>About Us</li>
            <li>Information</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className={styles.social}>
          <span>Follow Us:</span>
          <a href="#">Facebook</a>
          <a href="#">Twitter</a>
        </div>
        <div className={styles.payment}>
          <img src="/images/payment.svg" alt="Visa" />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
 