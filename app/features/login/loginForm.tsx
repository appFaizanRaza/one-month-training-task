"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "./loginSchema";
import { useRouter } from "next/navigation";
import { LABELS } from "@/app/constants/labels";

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

    if (email === LABELS.LOGIN.DEMO_EMAIL && password === LABELS.LOGIN.DEMO_PASSWORD) {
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
          <div className="logo-mark">{LABELS.LOGIN.LOGO}</div>
          <span className="logo-name">{LABELS.LOGIN.NAME}</span>
        </div>

        <h1 className="auth-heading">{LABELS.LOGIN.HEADING}</h1>
        <p className="auth-sub">{LABELS.LOGIN.SUBHEADING}</p>

        <div className="hint-row">
          <span>
            {LABELS.LOGIN.DEMO} <strong>{LABELS.LOGIN.DEMO_EMAIL}</strong> / <strong>{LABELS.LOGIN.DEMO_PASSWORD}</strong>
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="field">
            <label>{LABELS.LOGIN.EMAIL_LABEL}</label>
            <input
              type="email"
              placeholder={LABELS.LOGIN.EMAIL_PLACEHOLDER}
              className={errors.email ? "err" : ""}
              {...register("email")}
            />
            {errors.email && (
              <div className="err-msg">{errors.email.message}</div>
            )}
          </div>

          <div className="field">
            <label>{LABELS.LOGIN.PASSWORD_LABEL}</label>
            <div className="pw-wrap">
              <input
                type={showPw ? "text" : "password"}
                placeholder={LABELS.LOGIN.PASSWORD_PLACEHOLDER}
                className={errors.password ? "err" : ""}
                {...register("password")}
              />
              <button
                type="button"
                className="pw-toggle"
                onClick={() => setShowPw((s) => !s)}
                tabIndex={-1}
              >
                {showPw ? LABELS.LOGIN.HIDE_PASSWORD : LABELS.LOGIN.SHOW_PASSWORD}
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
            {isSubmitting ? LABELS.LOGIN.LOGIN_BUTTON_LOADING : LABELS.LOGIN.LOGIN_BUTTON}
          </button>
        </form>
      </div>
    </div>
  );
}
