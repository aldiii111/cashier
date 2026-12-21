import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
} from "@/src/components/ui/alert-dialog";

interface ClearCartDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  canConfirm: boolean;
  returnFocus: () => HTMLElement | null;
}

function ClearCartDialog({
  open,
  onOpenChange,
  onConfirm,
  canConfirm,
  returnFocus,
}: ClearCartDialogProps) {
  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent finalFocus={returnFocus}>
        <AlertDialogTitle>Clear order?</AlertDialogTitle>
        <AlertDialogDescription>
          Remove all items and reset customer name, order type, and table.
        </AlertDialogDescription>
        <AlertDialogCancel>Keep order</AlertDialogCancel>
        {!canConfirm && (
          <p className="text-label text-muted-foreground">
            Cart connection pending.
          </p>
        )}
        <AlertDialogAction disabled={!canConfirm} onClick={onConfirm}>
          Clear order
        </AlertDialogAction>
      </AlertDialogContent>
    </AlertDialog>
  );
}

export default ClearCartDialog;
