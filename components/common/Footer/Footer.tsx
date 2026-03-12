import Link from "next/link";
import { Home } from "lucide-react";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer} role="contentinfo">
      <Link href="/" className={styles.homeLink} aria-label="Go to home">
        <Home className={styles.homeIcon} />
      </Link>
      <p className={styles.copyright}>© 2026 Stelios assignment</p>
    </footer>
  );
};

export default Footer;
