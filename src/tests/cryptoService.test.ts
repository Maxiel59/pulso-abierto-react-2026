import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fetchAllCryptos } from '../services/cryptoService';

describe('Servicio cryptoService (Caso D)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('transforma correctamente una respuesta HTTP exitosa al formato CryptoItem[]', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 90000, eur: 83000, ars: 105000000 },
        ethereum: { usd: 3000, eur: 2750, ars: 3500000 },
        solana: { usd: 150, eur: 138, ars: 175000 }
      })
    } as Response);

    const result = await fetchAllCryptos();

    expect(result).toHaveLength(3);
    expect(result[0]).toEqual({
      id: 'bitcoin',
      name: 'Bitcoin',
      symbol: 'BTC',
      category: 'Capa 1',
      description: 'Primera criptomoneda descentralizada peer-to-peer creada en 2009.',
      prices: { usd: 90000, eur: 83000, ars: 105000000 }
    });
  });

  it('lanza un error cuando la respuesta HTTP tiene ok: false', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: false,
      status: 503,
      statusText: 'Service Unavailable'
    } as Response);

    await expect(fetchAllCryptos()).rejects.toThrow('Error del servidor: 503 Service Unavailable');
  });
});