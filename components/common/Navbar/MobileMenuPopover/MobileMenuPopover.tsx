"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { NAV_LINKS } from "@/constants/nav-links";
import styles from "./MobileMenuPopover.module.css";

const MobileMenuPopover = () => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        className={styles.hamburgerButton}
        aria-label="Open menu"
      >
        <Menu className={styles.hamburgerIcon} />
      </PopoverTrigger>
      <PopoverContent
        className={styles.popoverContent}
        side="bottom"
        align="end"
        sideOffset={15}
      >
        <ul className={styles.list}>
          {NAV_LINKS.map(({ href, label }) => (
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
