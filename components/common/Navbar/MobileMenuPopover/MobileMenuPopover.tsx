"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useAuth } from "@/context/AuthContext";
import { NAV_LINKS } from "@/constants/nav-links";
import { Menu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import styles from "./MobileMenuPopover.module.css";

const MobileMenuPopover = () => {
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();
  const navLinks = NAV_LINKS.filter(
    (link) => link.href !== "/my-list" || isAuthenticated,
  );

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={styles.hamburgerButton} aria-label="Open menu">
        <Menu className={styles.hamburgerIcon} />
      </PopoverTrigger>
      <PopoverContent
        className={styles.popoverContent}
        side="bottom"
        align="end"
        sideOffset={15}
      >
        <ul className={styles.list}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={styles.link}
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default MobileMenuPopover;
