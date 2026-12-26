import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import logo from "../../assets/logo.svg";
import cartIcon from "../../assets/cartIcon.svg";
import styles from "./Header.module.css";

export default function Header() {
  const { items } = useSelector((state) => state.cart);
  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header>
      <div className={`container ${styles.Header_inner}`}>
        <div className={styles.Header_side}>
          <Link className={styles.Header_logoLink} to="/">
            <img src={logo} alt="logo" className={styles.Header_logo} />
          </Link>
        </div>

        <nav className={styles.Header_nav}>
          <ul className={styles.Header_navBox}>
            <li className={styles.Header_navBox_hidden}>
              <Link to="/">Main Page</Link>
            </li>
            <li>
              <Link to="/categories">Categories</Link>
            </li>
            <li>
              <Link to="/products">All Products</Link>
            </li>
            <li>
              <Link to="/discounted-products">All Sales</Link>
            </li>
          </ul>
        </nav>

        <div className={styles.Header_side}>
          <Link className={styles.Header_cartLink} to="/cart">
            {items.length > 0 && (
              <p className={styles.Header_cartTotalQuantity}>{totalQuantity}</p>
            )}
            <img src={cartIcon} alt="cart" className={styles.Header_cart} />
          </Link>
        </div>
      </div>
    </header>
  );
}
