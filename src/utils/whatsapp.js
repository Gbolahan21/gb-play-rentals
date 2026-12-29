import { SITE_CONFIG } from "../config/site";
import { formatMoney } from "./formatters";

export function createWhatsAppOrderUrl({ items, totals, customer }) {
  const itemLines = items.map(
    (item) =>
      `• ${item.name} x${item.quantity} — ${formatMoney(item.lineTotal)}`,
  );

  const message = [
    `Hello ${SITE_CONFIG.businessName}! I'd like to place a game rental order.`,
    "",
    ...itemLines,
    "",
    `Game rental fees: ${formatMoney(totals.rentalSubtotal)}`,
    `Delivery fee: ${formatMoney(totals.deliveryFee)}`,
    `Refundable 30% damage deposit: ${formatMoney(totals.refundableDeposit)}`,
    `TOTAL TO PAY: ${formatMoney(totals.grandTotal)}`,
    "",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Delivery location: ${customer.location}`,
    `Rental / event date: ${customer.date}`,
    `Additional notes: ${customer.notes || "None"}`,
    "",
    "Please confirm availability and payment details. Thank you!",
  ].join("\n");

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
