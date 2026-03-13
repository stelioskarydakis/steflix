"use client";

import Input from "@/components/common/Input/Input";
import PasswordInput from "@/components/common/PasswordInput/PasswordInput";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { isValidEmail } from "@/helpers/email";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./LoginPage.module.css";

type LoginForm = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const router = useRouter();
  const { loginWithEmailPassword } = useAuth();
  const { showToast } = useToast();
  const [apiError, setApiError] = useState<string | null>(null);

  const getRedirectFrom = () => {
    if (typeof window === "undefined") return "/";
    const params = new URLSearchParams(window.location.search);
    const from = params.get("from");
    return from && from.startsWith("/") ? from : "/";
  };

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginForm>({
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (data: LoginForm) => {
    setApiError(null);
    const result = await loginWithEmailPassword({
      email: data.email,
      password: data.password,
    });

    if (!result.success) {
      setApiError(result.error);
      if (result.error === "Invalid email or password") {
        return;
      }
      showToast("Something went wrong");
      return;
    }

    router.push(getRedirectFrom());
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Log in</h1>
      <p className={styles.demoNote}>
        Demo: <span>demo@steflix.com / Password!!</span>
      </p>
      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        {apiError && <p className={styles.apiError}>{apiError}</p>}
        <Input
          id="login-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            validate: (value) => isValidEmail(value) || "Enter a valid email",
          })}
        />
        <PasswordInput
          id="login-password"
          label="Password"
          autoComplete="current-password"
          placeholder="••••••••"
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
          })}
        />
        <Button
          type="submit"
          className={styles.submitButton}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <span className={styles.buttonContent}>
              <Loader2 className={styles.loaderIcon} size={18} aria-hidden />
              Signing in…
            </span>
          ) : (
            "Sign in"
          )}
        </Button>
        <p className={styles.signInLink}>
          Don&apos;t have an account? <Link href="/signup">Sign up</Link>
        </p>
      </form>
    </div>
  );
};

export default LoginPage;
