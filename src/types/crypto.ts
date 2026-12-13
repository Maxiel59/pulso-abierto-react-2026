export type CryptoId = 'bitcoin' | 'ethereum' | 'solana';
export type CurrencyCode = 'usd' | 'eur' | 'ars';

export interface CurrencyConfig {
  code: CurrencyCode;
  label: string;
  symbol: string;
  locale: string;
}

export const SUPPORTED_CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  usd: {
    code: 'usd',
    label: 'Dólar Estadounidense (USD)',
    symbol: 'US$',
    locale: 'en-US'
  },
  eur: {
    code: 'eur',
    label: 'Euro (EUR)',
    symbol: '€',
    locale: 'es-ES'
  },
  ars: {
    code: 'ars',
    label: 'Peso Argentino (ARS)',
    symbol: '$',
    locale: 'es-AR'
  }
};

export interface CryptoMetadata {
  id: CryptoId;
  name: string;
  symbol: string;
  category: 'Capa 1' | 'Contratos Inteligentes';
  description: string;
}

export interface CryptoItem extends CryptoMetadata {
  prices: Record<CurrencyCode, number>;
}

export type RequestStatus = 'idle' | 'loading' | 'success' | 'empty' | 'error';

export const SUPPORTED_CRYPTOS: Record<CryptoId, CryptoMetadata> = {
  bitcoin: {
    id: 'bitcoin',
    name: 'Bitcoin',
    symbol: 'BTC',
    category: 'Capa 1',
    description: 'Primera criptomoneda descentralizada peer-to-peer creada en 2009.'
  },
  ethereum: {
    id: 'ethereum',
    name: 'Ethereum',
    symbol: 'ETH',
    category: 'Contratos Inteligentes',
    description: 'Plataforma descentralizada que permite la ejecución de contratos inteligentes.'
  },
  solana: {
    id: 'solana',
    name: 'Solana',
    symbol: 'SOL',
    category: 'Contratos Inteligentes',
    description: 'Blockchain de alto rendimiento diseñada para aplicaciones descentralizadas escalables.'
  }
};