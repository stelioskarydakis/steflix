"use client";

import Input from "@/components/common/Input/Input";
import PasswordInput from "@/components/common/PasswordInput/PasswordInput";
import { Button } from "@/components/ui/button";
import { PASSWORD_RULES } from "@/constants/password";
import { useAuth } from "@/context/AuthContext";
import { useToast } from "@/context/ToastContext";
import { isValidEmail } from "@/helpers/email";
import { isValidPassword } from "@/helpers/password";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import styles from "./SignUpPage.module.css";

type SignUpForm = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const SignUpPage = () => {
  const router = useRouter();
  const { signup } = useAuth();
  const { showToast } = useToast();
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<SignUpForm>({
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (data: SignUpForm) => {
    setApiError(null);
    const result = await signup({
      name: data.name,
      email: data.email,
      password: data.password,
    });

    if (!result.success) {
      setApiError(result.error);
      if (result.error === "Email is already registered") {
        return;
      }
      showToast("Something went wrong");
      return;
    }

    router.push("/");
  };

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Sign up</h1>
      <form
        className={styles.form}
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        {apiError && <p className={styles.apiError}>{apiError}</p>}
        <Input
          id="signup-name"
          label="Full Name"
          type="text"
          autoComplete="name"
          placeholder="Your name"
          error={errors.name?.message}
          {...register("name", {
            required: "Name is required",
            minLength: {
              value: 2,
              message: "Name must be at least 2 characters",
            },
          })}
        />
        <Input
          id="signup-email"
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          error={errors.email?.message}
          {...register("email", {
            required: "Email is required",
            validate: (value) =>
              isValidEmail(value) || "Enter a valid email",
          })}
        />
        <PasswordInput
          id="signup-password"
          label="Password"
          autoComplete="new-password"
          placeholder="••••••••"
          note={PASSWORD_RULES}
          error={errors.password?.message}
          {...register("password", {
            required: "Password is required",
            minLength: { value: 6, message: "At least 6 characters" },
            validate: (value) =>
              isValidPassword(value) ||
              "Need one capital letter and one non-letter (e.g. number or symbol).",
          })}
        />
        <PasswordInput
          id="signup-confirm"
          label="Confirm password"
          autoComplete="new-password"
          placeholder="••••••••"
          error={errors.confirmPassword?.message}
          {...register("confirmPassword", {
            required: "Please confirm your password",
            validate: (value) =>
              value === getValues("password") || "Passwords do not match",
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
              Creating account…
            </span>
          ) : (
            "Create account"
          )}
        </Button>
        <p className={styles.signInLink}>
          Already have an account? <Link href="/login">Log in</Link>
        </p>
      </form>
    </div>
  );
};

export default SignUpPage;
