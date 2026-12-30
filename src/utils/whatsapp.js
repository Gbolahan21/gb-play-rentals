
import { SITE_CONFIG } from "../config/site";
import { formatMoney } from "./formatters";

export function createWhatsAppOrderUrl({ items, totals, customer }) {
  const itemLines = items.map(
    (item) =>
      `• ${item.name} x${item.quantity} — ${formatMoney(item.lineTotal)} per day`,
  );

  const [year, month, day] = customer.endDate.split("-").map(Number);
  const returnDate = new Date(year, month - 1, day + 1);

  const formattedReturnDate = returnDate.toLocaleDateString("en-NG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const message = [
    `Hello ${SITE_CONFIG.businessName}! I'd like to place a game rental order.`,
    "",
    "GAMES SELECTED:",
    ...itemLines,
    "",
    "RENTAL DETAILS:",
    `Rental start date: ${customer.startDate}`,
    `Final rental day: ${customer.endDate}`,
    `Rental duration: ${totals.rentalDays} day(s)`,
    `Return deadline: ${formattedReturnDate}, 12 noon`,
    "",
    "PRICE BREAKDOWN:",
    `Daily rental subtotal: ${formatMoney(totals.dailyRentalSubtotal)}`,
    `Rental subtotal (${totals.rentalDays} days): ${formatMoney(totals.rentalSubtotal)}`,
    `Multi-day discount: ${
      totals.requiresCustomQuote
        ? "Custom quotation required"
        : `${Math.round(totals.discountRate * 100)}% (-${formatMoney(totals.discountAmount)})`
    }`,
    `Discounted rental fees: ${
      totals.requiresCustomQuote
        ? "To be confirmed"
        : formatMoney(totals.discountedRentalTotal)
    }`,
    `Delivery fee: ${formatMoney(totals.deliveryFee)}`,
    `Refundable damage deposit: ${
      totals.requiresCustomQuote
        ? "To be confirmed"
        : formatMoney(totals.refundableDeposit)
    }`,
    `TOTAL TO PAY: ${
      totals.requiresCustomQuote
        ? "Please provide a quotation"
        : formatMoney(totals.grandTotal)
    }`,
    "",
    "CUSTOMER DETAILS:",
    `Name: ${customer.name}`,
    `Phone: ${customer.phone}`,
    `Delivery location: ${customer.location}`,
    `Additional notes: ${customer.notes || "None"}`,
    "",
    "Please confirm game availability and payment details. Thank you!",
  ].join("\n");

  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
