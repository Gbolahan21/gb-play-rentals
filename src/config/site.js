/** Central business settings. */
export const SITE_CONFIG = {
  businessName: "GB Play Rentals",
  tagline: "Rent the fun. Create the memories.",

  // Values loaded from .env
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER,
  deliveryFee: Number(import.meta.env.VITE_DELIVERY_FEE || 0),
  refundableDepositRate: Number(
    import.meta.env.VITE_REFUNDABLE_DEPOSIT_RATE || 0,
  ),
  currency: import.meta.env.VITE_CURRENCY || "NGN",

  locale: "en-NG",
};
