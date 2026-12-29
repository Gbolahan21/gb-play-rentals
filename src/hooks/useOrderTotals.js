import { useMemo } from "react";
import { SITE_CONFIG } from "../config/site";

/** Keeps every displayed order amount derived from one calculation. */
export function useOrderTotals(items) {
  return useMemo(() => {
    const rentalSubtotal = items.reduce(
      (total, item) => total + item.lineTotal,
      0,
    );
    const deliveryFee = items.length ? SITE_CONFIG.deliveryFee : 0;
    const refundableDeposit = Math.round(
      rentalSubtotal * SITE_CONFIG.refundableDepositRate,
    );

    return {
      rentalSubtotal,
      deliveryFee,
      refundableDeposit,
      grandTotal: rentalSubtotal + deliveryFee + refundableDeposit,
    };
  }, [items]);
}
