import { Input } from "@/src/components/ui/input";

interface CashPaymentProps {
  amount: string;
  change?: number;
  disabled: boolean;
  onChange: (value: string) => void;
}

export default function CashPayment({
  amount,
  change,
  disabled,
  onChange,
}: CashPaymentProps) {
  return (
    <label className="grid gap-2 text-small">
      Amount received
      <Input
        type="text"
        inputMode="decimal"
        value={amount}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      />
      {change !== undefined && <span>Change ${change.toFixed(2)}</span>}
    </label>
  );
}
