"use client";

import * as React from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Input } from "@/src/components/ui/input";
import { Label } from "@/src/components/ui/label";
import type { SignupPayload } from "../types";
import { AuthErrorAlert } from "./AuthErrorAlert";
import { PasswordInput } from "./PasswordInput";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

export interface SignupFormProps {
  onSubmit?: (payload: SignupPayload) => void | Promise<void>;
  isLoading?: boolean;
  error?: string | null;
  defaultValues?: Partial<SignupPayload>;
}

interface SignupFieldErrors {
  name?: string;
  email?: string;
  password?: string;
}

export function SignupForm({
  onSubmit,
  isLoading = false,
  error,
  defaultValues,
}: SignupFormProps) {
  const [name, setName] = React.useState(defaultValues?.name ?? "");
  const [email, setEmail] = React.useState(defaultValues?.email ?? "");
  const [password, setPassword] = React.useState(defaultValues?.password ?? "");
  const [fieldErrors, setFieldErrors] = React.useState<SignupFieldErrors>({});
  const [localError, setLocalError] = React.useState<string | null>(null);
  const [previewNotice, setPreviewNotice] = React.useState<string | null>(null);
  const [isPending, setIsPending] = React.useState(false);

  const nameRef = React.useRef<HTMLInputElement>(null);
  const emailRef = React.useRef<HTMLInputElement>(null);
  const passwordRef = React.useRef<HTMLInputElement>(null);

  const submitting = isLoading || isPending;
  const displayError = error ?? localError;

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPreviewNotice(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const nextErrors: SignupFieldErrors = {};

    if (!trimmedName) {
      nextErrors.name = "Enter your full name.";
    }

    if (!trimmedEmail) {
      nextErrors.email = "Enter your email address.";
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!password) {
      nextErrors.password = "Create a password.";
    } else if (password.length < MIN_PASSWORD_LENGTH) {
      nextErrors.password = `Password must be at least ${MIN_PASSWORD_LENGTH} characters.`;
    }

    if (nextErrors.name || nextErrors.email || nextErrors.password) {
      setFieldErrors(nextErrors);
      setLocalError(
        nextErrors.name ?? nextErrors.email ?? nextErrors.password ?? null
      );
      if (nextErrors.name) {
        nameRef.current?.focus();
      } else if (nextErrors.email) {
        emailRef.current?.focus();
      } else {
        passwordRef.current?.focus();
      }
      return;
    }

    setFieldErrors({});
    setLocalError(null);

    if (!onSubmit) {
      setPreviewNotice("Form is valid. Backend registration is not connected yet.");
      return;
    }

    try {
      setIsPending(true);
      await onSubmit({
        name: trimmedName,
        email: trimmedEmail,
        password,
      });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <Label htmlFor="signup-name">Full name</Label>
        <Input
          ref={nameRef}
          id="signup-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Your full name"
          value={name}
          disabled={submitting}
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={displayError ? "signup-error" : undefined}
          onChange={(event) => {
            setName(event.target.value);
            if (fieldErrors.name || localError) {
              setFieldErrors((prev) => ({ ...prev, name: undefined }));
              setLocalError(null);
            }
          }}
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="signup-email">Email</Label>
        <Input
          ref={emailRef}
          id="signup-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={email}
          disabled={submitting}
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={displayError ? "signup-error" : undefined}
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
        <Label htmlFor="signup-password">Password</Label>
        <PasswordInput
          ref={passwordRef}
          id="signup-password"
          name="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          value={password}
          disabled={submitting}
          aria-invalid={Boolean(fieldErrors.password)}
          aria-describedby={displayError ? "signup-error" : undefined}
          onChange={(event) => {
            setPassword(event.target.value);
            if (fieldErrors.password || localError) {
              setFieldErrors((prev) => ({ ...prev, password: undefined }));
              setLocalError(null);
            }
          }}
        />
      </div>

      <AuthErrorAlert id="signup-error" message={displayError} />

      {previewNotice ? (
        <div
          role="status"
          className="rounded-sm border border-border bg-muted px-3.5 py-2.5 text-label text-foreground"
        >
          <span>{previewNotice} </span>
          <Link
            href="/login"
            className="font-medium text-accent-foreground underline underline-offset-4"
          >
            Go to Sign in
          </Link>
        </div>
      ) : null}

      <Button type="submit" size="lg" className="mt-1 w-full" disabled={submitting}>
        {submitting ? (
          <>
            <Loader2 aria-hidden="true" className="size-4 animate-spin" />
            Creating account...
          </>
        ) : (
          "Create account"
        )}
      </Button>
    </form>
  );
}
