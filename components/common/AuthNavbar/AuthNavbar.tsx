import LogoLink from "@/components/common/LogoLink/LogoLink";
import styles from "./AuthNavbar.module.css";

const AuthNavbar = () => {
  return (
    <header className={styles.header} role="banner">
      <div className={styles.container}>
        <LogoLink />
      </div>
    </header>
  );
};

export default AuthNavbar;
