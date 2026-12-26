import i404 from "../../assets/*.svg"
import Button from "../../components/button/Button";
import { Link } from "react-router-dom";
import styles from "./NotFound.module.css"
import React from "react";

export default function NotFound() {
    return (
      <div className={styles.NotFound}>
      <div className={styles.NotFound_top}>
        <img src={i404} alt="issue 404" />
      </div>
      <div className={styles.NotFound_bottom}>
        <h2>Page Not Found</h2>
        <p>We’re sorry, the page you requested could not be found.
        Please go back to the homepage.</p>
       <Link to='/'> <Button>Go Home</Button> </Link>
      </div>
      </div>
    );
  }

  