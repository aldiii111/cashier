import React from "react";

interface CartListProps {
  children: React.ReactNode;
  isEmpty?: boolean;
}

function CartList({ children, isEmpty = false }: CartListProps) {
  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center">
        <p className="text-small font-medium text-foreground">Cart is empty</p>
        <p className="text-label text-muted-foreground mt-1">
          Select dishes from the menu to add here.
        </p>
      </div>
    );
  }

  return <div className="flex flex-col gap-2">{children}</div>;
}

export default CartList;
