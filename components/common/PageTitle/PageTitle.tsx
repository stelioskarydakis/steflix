import styles from "./PageTitle.module.css";

const PageTitle = ({ children, id }: { children: React.ReactNode; id?: string }) => {
  return (
    <h1 id={id} className={styles.title}>
      {children}
    </h1>
  );
};

export default PageTitle;
