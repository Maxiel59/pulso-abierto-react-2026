import { type CurrencyCode, SUPPORTED_CURRENCIES } from '../types/crypto';

export function formatCryptoPrice(amount: number, currency: CurrencyCode): string {
  const currencyInfo = SUPPORTED_CURRENCIES[currency];
  const formattedAmount = amount.toLocaleString(currencyInfo.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });

  return `${currencyInfo.symbol}${formattedAmount} ${currency.toUpperCase()}`;
}
