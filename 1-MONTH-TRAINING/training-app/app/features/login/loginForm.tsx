"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./loginSchema";
import { useRouter } from "next/navigation";

export function LoginForm({}) {
  const router = useRouter();

  const [showPw, setShowPw] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm({ resolver: zodResolver(loginSchema), mode: "onChange" });

  const onSubmit = (data: { email: any; password: any }) => {
    const { email, password } = data;
    console.log("Form submitted with:", data);

    if (email === "admin@test.com" && password === "123456") {
      document.cookie = "token=demo-token; path=/; SameSite=Lax";

      router.push("/");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
    <div className="auth-wrap">
      <div className="grid-bg" />
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-mark">NT</div>
          <span className="logo-name">NextJS Training</span>
        </div>

        <h1 className="auth-heading">Welcome back</h1>
        <p className="auth-sub">Sign in to access your protected dashboard</p>

        <div className="hint-row">
          <span>
            Demo — <strong>admin@test.com</strong> / <strong>123456</strong>
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="field">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="you@example.com"
              className={errors.email ? "err" : ""}
              {...register("email")}
            />
            {errors.email && (
              <div className="err-msg">{errors.email.message}</div>
            )}
          </div>

          <div className="field">
            <label>Password</label>
            <div className="pw-wrap">
              <input
                type={showPw ? "text" : "password"}
                placeholder="••••••••"
                className={errors.password ? "err" : ""}
                {...register("password")}
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((s) => !s)}
                tabIndex={-1}
              >
                {showPw ? "🙈" : "👁"}
              </button>
            </div>
            {errors.password && (
              <div className="err-msg">{errors.password.message}</div>
            )}
          </div>

          <button
            type="submit"
            className="btn-login"
            disabled={isSubmitting || !isValid}
          >
            {isSubmitting && <span className="spinner" />}
            {isSubmitting ? "Signing in…" : "Sign In →"}
          </button>
        </form>
      </div>
    </div>
  );
}
