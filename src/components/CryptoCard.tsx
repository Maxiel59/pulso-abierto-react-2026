import { Link } from 'react-router-dom';
import { useFavoritesStore } from '../store/favoritesStore';
import { type CryptoItem, type CurrencyCode } from '../types/crypto';
import { formatCryptoPrice } from '../utils/formatPrice';

interface CryptoCardProps {
  crypto: CryptoItem;
  currency: CurrencyCode;
}

export function CryptoCard({ crypto, currency }: CryptoCardProps) {
  const isFavorite = useFavoritesStore((state) => state.favoriteIds.includes(crypto.id));
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  return (
    <article className={`crypto-card ${isFavorite ? 'crypto-card--favorite' : ''}`}>
      <div className="crypto-card__header">
        <div>
          <h3>
            {crypto.name} <span className="symbol">({crypto.symbol})</span>
          </h3>
          <span className="badge">{crypto.category}</span>
        </div>

        <button
          type="button"
          className="btn-favorite"
          onClick={() => toggleFavorite(crypto.id)}
          aria-pressed={isFavorite}
          aria-label={
            isFavorite ? `Quitar ${crypto.name} de destacados` : `Destacar ${crypto.name}`
          }
        >
          {isFavorite ? '★ Destacado' : '☆ Destacar'}
        </button>
      </div>

      <p className="price">{formatCryptoPrice(crypto.prices[currency], currency)}</p>

      <div className="crypto-card__actions">
        <Link to={`/criptomonedas/${crypto.id}`} className="detail-link">
          Ver detalle completo →
        </Link>
      </div>
    </article>
  );
}