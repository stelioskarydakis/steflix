import styles from "./PageSubtitle.module.css";

const PageSubtitle = ({ children, id }: { children: React.ReactNode; id?: string }) => {
  return (
    <p id={id} className={styles.subtitle}>
      {children}
    </p>
  );
};

export default PageSubtitle;
