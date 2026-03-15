"use client";

import LogoLink from "@/components/common/LogoLink/LogoLink";
import AvatarMenuPopover from "@/components/common/Navbar/AvatarMenuPopover/AvatarMenuPopover";
import MobileMenuPopover from "@/components/common/Navbar/MobileMenuPopover/MobileMenuPopover";
import { NAV_LINKS } from "@/constants/nav-links";
import { useAuth } from "@/context/AuthContext";
import { Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const router = useRouter();
  const { isAuthenticated, isLoading, user } = useAuth();

  return (
    <header className={styles.header} role="banner">
      <div className={styles.container}>
        <div className={styles.left}>
          <LogoLink />
          <nav className={styles.nav} aria-label="Main navigation">
            <ul className={styles.navList}>
              {NAV_LINKS.filter(
                (link) => link.href !== "/my-list" || isAuthenticated,
              ).map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className={styles.navLink}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className={styles.right}>
          <Link
            href="/movies"
            className={styles.searchButton}
            aria-label="Go to movies search"
          >
            <Search className={styles.searchIcon} />
          </Link>
          {!isLoading && (
            <>
              {isAuthenticated ? (
                <>
                  <AvatarMenuPopover
                    user={user}
                    avatarClassName={styles.avatar}
                    avatarFallbackClassName={styles.avatarFallback}
                  />
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className={styles.textLink}
                    onClick={() => router.push("/login")}
                    aria-label="Go to login page"
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className={styles.textLink}
                    onClick={() => router.push("/signup")}
                    aria-label="Go to sign up page"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </>
          )}
          <div className={styles.mobileHamburger}>
            <MobileMenuPopover />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
