import { AlertCircle } from "lucide-react";

export interface AuthErrorAlertProps {
  message?: string | null;
  id?: string;
}

export function AuthErrorAlert({ message, id }: AuthErrorAlertProps) {
  if (!message) return null;

  return (
    <div
      id={id}
      role="alert"
      className="flex items-start gap-2.5 rounded-sm border border-destructive/30 bg-destructive/12 px-3.5 py-2.5 text-label text-foreground"
    >
      <AlertCircle
        aria-hidden="true"
        className="mt-0.5 size-4 shrink-0 text-destructive"
      />
      <span>{message}</span>
    </div>
  );
}
