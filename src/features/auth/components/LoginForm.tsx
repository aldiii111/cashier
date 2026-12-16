"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import type { LoginPayload } from "../types";
import { AuthErrorAlert } from "./AuthErrorAlert";
import { PasswordInput } from "./PasswordInput";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface LoginFormProps {
  onSubmit?: (payload: LoginPayload) => void | Promise<void>;
  isLoading?: boolean;
  error?: string | null;
  defaultValues?: Partial<LoginPayload>;
}

interface LoginFieldErrors {
  email?: string;
  password?: string;
}

export function LoginForm({
  onSubmit,
  isLoading = false,
  error,
  defaultValues,
}: LoginFormProps) {
  const [email, setEmail] = React.useState(defaultValues?.email ?? "");
  const [password, setPassword] = React.useState(defaultValues?.password ?? "");
  const [fieldErrors, setFieldErrors] = React.useState<LoginFieldErrors>({});
  const [localError, setLocalError] = React.useState<string | null>(null);
  const [previewNotice, setPreviewNotice] = React.useState<string | null>(null);
  const [isPending, setIsPending] = React.useState(false);

  const emailRef = React.useRef<HTMLInputElement>(null);
  const passwordRef = React.useRef<HTMLInputElement>(null);

  const submitting = isLoading || isPending;
  const displayError = error ?? localError;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewNotice(null);

    const trimmedEmail = email.trim();
    const nextErrors: LoginFieldErrors = {};

    if (!trimmedEmail) {
      nextErrors.email = "Enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Enter your password.";
    }

    if (nextErrors.email || nextErrors.password) {
      setFieldErrors(nextErrors);
      setLocalError(nextErrors.email ?? nextErrors.password ?? null);
      if (nextErrors.email) {
        emailRef.current?.focus();
      } else {
        passwordRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    setLocalError(null);

    if (!onSubmit) {
      setPreviewNotice("Form is valid. Backend authentication is not connected yet.");
      return;
    }

    try {
      setIsPending(true);
      await onSubmit({ email: trimmedEmail, password });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="login-email">Email</Label>
        <Input
          ref={emailRef}
          id="login-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={email}
          disabled={submitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={displayError ? "login-error" : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            if (fieldErrors.email || localError) {
              setFieldErrors((prev) => ({ ...prev, email: undefined }));
              setLocalError(null);
            }
          }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="login-password">Password</Label>
        <PasswordInput
          ref={passwordRef}
          id="login-password"
          name="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={password}
          disabled={submitting}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={displayError ? "login-error" : undefined}
          onChange={(event) => {
            setPassword(event.target.value);
            if (fieldErrors.password || localError) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
              setLocalError(null);
            }
          }}
        />
      </div>

      <AuthErrorAlert id="login-error" message={displayError} />

      {previewNotice ? (
        <div
          role="status"
          className="rounded-sm border border-border bg-muted px-3.5 py-2.5 text-label text-foreground"
        >
          <span>{previewNotice} </span>
          <Link
            href="/product"
            className="font-medium text-accent-foreground underline underline-offset-4"
          >
            Open Cashier
          </Link>
        </div>
      ) : null}

      <Button type="submit" size="lg" className="mt-1 w-full" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            Signing in...
          </>
        ) : (
          "Sign in"
        )}
      </Button>
    </form>
  );
}
