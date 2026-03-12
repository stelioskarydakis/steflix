import Image from "next/image";
import Link from "next/link";
import styles from "./LogoLink.module.css";

const LogoLink = () => {
  return (
    <Link href="/" className={styles.link} aria-label="Go to home">
      <Image
        src="/LOGO.svg"
        alt="Logo"
        width={120}
        height={22}
        className={styles.logo}
        priority
      />
    </Link>
  );
};

export default LogoLink;
