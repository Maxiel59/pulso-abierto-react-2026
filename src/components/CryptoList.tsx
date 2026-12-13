import type { CryptoItem, CurrencyCode } from '../types/crypto';
import { CryptoCard } from './CryptoCard';

interface CryptoListProps {
  cryptos: CryptoItem[];
  currency: CurrencyCode;
}

export function CryptoList({ cryptos, currency }: CryptoListProps) {
  if (cryptos.length === 0) return null;

  return (
    <section className="results-section" aria-labelledby="results-heading">
      <div className="results-header">
        <h2 id="results-heading">Resultados de la Cotización ({currency.toUpperCase()})</h2>
        <p className="results-count">
          Mostrando <strong>{cryptos.length}</strong>{' '}
          {cryptos.length === 1 ? 'activo encontrado' : 'activos encontrados'}
        </p>
      </div>

      <div className="cards-grid">
        {cryptos.map((crypto) => (
          <CryptoCard key={crypto.id} crypto={crypto} currency={currency} />
        ))}
      </div>
    </section>
  );
}