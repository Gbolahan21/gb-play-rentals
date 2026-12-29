import { SITE_CONFIG } from "../config/site";

const currencyFormatter = new Intl.NumberFormat(SITE_CONFIG.locale, {
  style: "currency",
  currency: SITE_CONFIG.currency,
  maximumFractionDigits: 0,
});

export const formatMoney = (amount = 0) => currencyFormatter.format(amount);
