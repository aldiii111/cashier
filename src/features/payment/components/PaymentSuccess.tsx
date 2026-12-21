import { CheckCircle } from "lucide-react";

export default function PaymentSuccess({ method, change }: { method: string; change?: number }) {
  return (
    <div className="space-y-2">
      <CheckCircle aria-hidden="true" />
      <p role="status">{method} payment complete.</p>
      {change !== undefined && <p>Change ${change.toFixed(2)}</p>}
    </div>
  );
}
