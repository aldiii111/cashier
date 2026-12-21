"use client";

import { Loader2 } from "lucide-react";
import { Button } from "@/src/components/ui/button";

interface ProcessButtonProps {
  onProcess?: () => void | Promise<void>;
  isLoading?: boolean;
  disabled?: boolean;
  total?: number;
  ref?: React.Ref<HTMLButtonElement>;
}

function ProcessButton({
  onProcess,
  isLoading = false,
  disabled = false,
  total,
  ref,
}: ProcessButtonProps) {
  return (
    <Button
      ref={ref}
      type="button"
      size="lg"
      className="w-full"
      onClick={onProcess}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <>
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          <span>Processing...</span>
        </>
      ) : (
        <span className="flex w-full items-center justify-center gap-2">
          <span>Process Order</span>
          {typeof total === "number" && (
            <span className="tabular-nums">${total.toFixed(2)}</span>
          )}
        </span>
      )}
    </Button>
  );
}

export default ProcessButton;
