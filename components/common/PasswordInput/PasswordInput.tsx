"use client";

import { Eye, EyeOff } from "lucide-react";
import { forwardRef, useState } from "react";
import styles from "./PasswordInput.module.css";

type PasswordInputProps = Omit<
  React.ComponentPropsWithoutRef<"input">,
  "type" | "className"
> & {
  id: string;
  label?: string;
  error?: string;
  note?: string;
  className?: string;
};

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  ({ id, label, error, note, className, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false);

    return (
      <div className={`${styles.fieldGroup} ${className ?? ""}`.trim()}>
        {label && (
          <label className={styles.label} htmlFor={id}>
            {label}
          </label>
        )}
        <div className={styles.passwordWrapper}>
          <input
            ref={ref}
            id={id}
            type={showPassword ? "text" : "password"}
            className={`${styles.input} ${error ? styles.inputError : ""}`.trim()}
            aria-invalid={!!error}
            aria-describedby={
              error ? `${id}-error` : note ? `${id}-note` : undefined
            }
            {...props}
          />
          <button
            type="button"
            onClick={() => setShowPassword((p) => !p)}
            className={styles.passwordToggle}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? (
              <EyeOff aria-hidden />
            ) : (
              <Eye aria-hidden />
            )}
          </button>
        </div>
        {note && (
          <p id={`${id}-note`} className={styles.note}>
            {note}
          </p>
        )}
        {error && (
          <span id={`${id}-error`} className={styles.errorText} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  }
);

PasswordInput.displayName = "PasswordInput";

export default PasswordInput;
