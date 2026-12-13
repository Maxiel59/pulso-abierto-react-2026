import {
  type CryptoId,
  type CryptoItem,
  type CurrencyCode,
  SUPPORTED_CRYPTOS
} from '../types/crypto';

interface CoinGeckoPriceEntry {
  usd?: number;
  eur?: number;
  ars?: number;
}

interface CoinGeckoPriceResponse {
  [key: string]: CoinGeckoPriceEntry | undefined;
}

const ALL_CRYPTOS_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd,eur,ars';

function mapEntryToPrices(entry?: CoinGeckoPriceEntry): Record<CurrencyCode, number> | null {
  if (
    typeof entry?.usd !== 'number' ||
    typeof entry?.eur !== 'number' ||
    typeof entry?.ars !== 'number'
  ) {
    return null;
  }

  return {
    usd: entry.usd,
    eur: entry.eur,
    ars: entry.ars
  };
}

export async function fetchAllCryptos(demoMode?: string | null): Promise<CryptoItem[]> {
  if (demoMode === 'error') {
    throw new Error('Simulación de fallo de red solicitada mediante parámetro URL.');
  }

  const response = await fetch(ALL_CRYPTOS_URL);

  if (!response.ok) {
    throw new Error(`Error del servidor: ${response.status} ${response.statusText}`);
  }

  const data: CoinGeckoPriceResponse = await response.json();

  if (demoMode === 'empty') {
    return [];
  }

  const items: CryptoItem[] = [];
  (Object.keys(SUPPORTED_CRYPTOS) as CryptoId[]).forEach((id) => {
    const prices = mapEntryToPrices(data[id]);
    if (prices) {
      items.push({
        ...SUPPORTED_CRYPTOS[id],
        prices
      });
    }
  });

  return items;
}

export async function fetchCryptoById(id: string): Promise<CryptoItem> {
  if (!(id in SUPPORTED_CRYPTOS)) {
    throw new Error('Criptomoneda no soportada.');
  }

  const typedId = id as CryptoId;
  const response = await fetch(
    `https://api.coingecko.com/api/v3/simple/price?ids=${typedId}&vs_currencies=usd,eur,ars`
  );

  if (!response.ok) {
    throw new Error(`Error al consultar detalle: ${response.status}`);
  }

  const data: CoinGeckoPriceResponse = await response.json();
  const prices = mapEntryToPrices(data[typedId]);

  if (!prices) {
    throw new Error('No se encontró cotización disponible para este activo.');
  }

  return {
    ...SUPPORTED_CRYPTOS[typedId],
    prices
  };
}