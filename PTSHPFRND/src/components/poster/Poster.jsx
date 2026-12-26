import { Link } from "react-router-dom";
import styles from "./Poster.module.css";
import React from "react";

export default function Poster() {
  return (
    <div className={styles.Poster}>
      <h1>Amazing Discounts on Pets Products!</h1>
      <Link style={{ alignSelf: "flex-start" }} to="/discounted-products">
        <div className={styles.Poster_bnt} style={{ padding: "16px 56px" }}>
          Check out
        </div>
      </Link>
    </div>
    )
  ;
}
