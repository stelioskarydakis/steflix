"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Link from "next/link";
import { useState } from "react";
import styles from "./AvatarMenuPopover.module.css";

type AvatarMenuPopoverProps = {
  avatarClassName?: string;
  avatarFallbackClassName?: string;
};

const AvatarMenuPopover = ({
  avatarClassName,
  avatarFallbackClassName,
}: AvatarMenuPopoverProps) => {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={styles.trigger} aria-label="User menu">
        <Avatar className={avatarClassName}>
          <AvatarFallback className={avatarFallbackClassName}>
            ST
          </AvatarFallback>
        </Avatar>
      </PopoverTrigger>
      <PopoverContent
        className={styles.popoverContent}
        side="bottom"
        align="end"
        sideOffset={18}
      >
        <ul className={styles.list}>
          <li>
            <Link
              href="/my-list"
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              My List
            </Link>
          </li>
          <li className={styles.logoutItem}>
            <Link
              href="/login"
              className={styles.logoutLink}
              onClick={() => setOpen(false)}
            >
              Logout
            </Link>
          </li>
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default AvatarMenuPopover;
