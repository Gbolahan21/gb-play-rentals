
import { useMemo } from "react";
import { SITE_CONFIG } from "../config/site";

function getRentalDiscountRate(days) {
  if (days >= 8) return null;
  if (days >= 5) return 0.15;
  if (days >= 3) return 0.10;
  if (days >= 2) return 0.05;
  return 0;
}

export function useOrderTotals(items, rentalDays = 1) {
  return useMemo(() => {
    const dailyRentalSubtotal = items.reduce(
      (total, item) => total + item.lineTotal,
      0,
    );

    const days = Math.max(1, Math.floor(Number(rentalDays) || 1));
    const rentalSubtotal = dailyRentalSubtotal * days;
    const discountRate = getRentalDiscountRate(days);
    const requiresCustomQuote = discountRate === null;

    const discountAmount = requiresCustomQuote
      ? 0
      : Math.round(rentalSubtotal * discountRate);

    const discountedRentalTotal = requiresCustomQuote
      ? null
      : rentalSubtotal - discountAmount;

    const deliveryFee = items.length ? SITE_CONFIG.deliveryFee : 0;

    const refundableDeposit = requiresCustomQuote
      ? null
      : Math.round(
          discountedRentalTotal * SITE_CONFIG.refundableDepositRate,
        );

    const grandTotal = requiresCustomQuote
      ? null
      : discountedRentalTotal + deliveryFee + refundableDeposit;

    return {
      dailyRentalSubtotal,
      rentalDays: days,
      discountRate,
      discountAmount,
      rentalSubtotal,
      discountedRentalTotal,
      deliveryFee,
      refundableDeposit,
      requiresCustomQuote,
      grandTotal,
    };
  }, [items, rentalDays]);
}
