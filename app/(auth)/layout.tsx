import AuthNavbar from "@/components/common/AuthNavbar/AuthNavbar";
import Footer from "@/components/common/Footer/Footer";
import styles from "./layout.module.css";

const AuthLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className={styles.wrapper}>
      <AuthNavbar />
      <main className={styles.main}>{children}</main>
      <Footer />
    </div>
  );
};

export default AuthLayout;
