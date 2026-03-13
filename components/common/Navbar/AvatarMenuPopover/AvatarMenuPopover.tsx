"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import type { AuthUser } from "@/lib/auth";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import styles from "./AvatarMenuPopover.module.css";

type AvatarMenuPopoverProps = {
  user: AuthUser | null;
  avatarClassName?: string;
  avatarFallbackClassName?: string;
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((s) => s[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

const AvatarMenuPopover = ({
  user,
  avatarClassName,
  avatarFallbackClassName,
}: AvatarMenuPopoverProps) => {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const { logout } = useAuth();
  const { showToast } = useToast();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      logout();
      setOpen(false);
      const stayOnMovies = pathname === "/movies" || pathname.startsWith("/movies/");
      router.push(stayOnMovies ? "/movies" : "/");
    } catch {
      showToast("Something went wrong");
    } finally {
      setLoggingOut(false);
    }
  };

  const initials = user ? getInitials(user.name) : "?";

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className={styles.trigger} aria-label="User menu">
        <Avatar className={avatarClassName}>
          <AvatarFallback className={avatarFallbackClassName}>
            {initials}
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
            <button
              type="button"
              className={styles.logoutLink}
              onClick={handleLogout}
              disabled={loggingOut}
            >
              Logout{" "}
              {loggingOut ? (
                <Loader2 className={styles.loaderIcon} size={18} aria-hidden />
              ) : null}
            </button>
          </li>
        </ul>
      </PopoverContent>
    </Popover>
  );
};

export default AvatarMenuPopover;
