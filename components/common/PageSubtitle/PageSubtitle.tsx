import styles from "./PageSubtitle.module.css";

const PageSubtitle = ({ children }: { children: React.ReactNode }) => {
  return <p className={styles.subtitle}>{children}</p>;
};

export default PageSubtitle;
