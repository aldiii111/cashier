interface PriceBreakdownProps {
  total?: number;
}

function PriceBreakdown({ total = 0 }: PriceBreakdownProps) {
  return (
    <div className="flex items-baseline justify-between">
      <span className="text-label text-muted-foreground">Total</span>
      <span className="text-h3 font-medium leading-none text-foreground tabular-nums">
        ${total.toFixed(2)}
      </span>
    </div>
  );
}

export default PriceBreakdown;
