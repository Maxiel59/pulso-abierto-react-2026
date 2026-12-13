import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { StatusMessage } from '../components/StatusMessage';
import { ALLOWED_CURRENCIES } from '../schemas/searchSchema';
import { fetchCryptoById } from '../services/cryptoService';
import { formatCryptoPrice } from '../utils/formatPrice';
import { useFavoritesStore } from '../store/favoritesStore';
import {
  type CryptoId,
  type CryptoItem,
  type CurrencyCode,
  type RequestStatus,
  SUPPORTED_CRYPTOS,
  SUPPORTED_CURRENCIES
} from '../types/crypto';

export function CryptoDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [crypto, setCrypto] = useState<CryptoItem | null>(null);
  const [currency, setCurrency] = useState<CurrencyCode>('usd');
  const [status, setStatus] = useState<RequestStatus>('loading');
  const [errorMessage, setErrorMessage] = useState<string>('');

  const isValidId = Boolean(id && id in SUPPORTED_CRYPTOS);
  const isFavorite = useFavoritesStore((state) =>
    isValidId ? state.favoriteIds.includes(id as CryptoId) : false
  );
  const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite);

  const loadDetail = async () => {
    if (!id || !isValidId) {
      setStatus('error');
      setErrorMessage(`El activo "${id ?? ''}" no existe en el catálogo de Pulso Abierto.`);
      return;
    }

    setStatus('loading');
    try {
      const item = await fetchCryptoById(id);
      setCrypto(item);
      setStatus('success');
    } catch (error: unknown) {
      setErrorMessage(
        error instanceof Error ? error.message : 'No se pudo cargar el detalle del activo.'
      );
      setStatus('error');
    }
  };

  useEffect(() => {
    let isMounted = true;

    const run = async () => {
      if (!id || !(id in SUPPORTED_CRYPTOS)) {
        if (isMounted) {
          setStatus('error');
          setErrorMessage(`El activo "${id ?? ''}" no existe en el catálogo de Pulso Abierto.`);
        }
        return;
      }

      if (isMounted) setStatus('loading');
      try {
        const item = await fetchCryptoById(id);
        if (isMounted) {
          setCrypto(item);
          setStatus('success');
        }
      } catch (error: unknown) {
        if (isMounted) {
          setErrorMessage(
            error instanceof Error ? error.message : 'No se pudo cargar el detalle del activo.'
          );
          setStatus('error');
        }
      }
    };

    run();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const currencyInfo = SUPPORTED_CURRENCIES[currency];

  return (
    <section className="detail-page" aria-labelledby="detail-heading">
      <nav aria-label="Navegación de retorno" className="breadcrumb">
        <Link to="/" className="back-link">
          ← Volver al listado de cotizaciones
        </Link>
      </nav>

      {status === 'loading' && <StatusMessage status="loading" />}

      {status === 'error' && (
        <StatusMessage
          status="error"
          errorMessage={errorMessage}
          onRetry={isValidId ? loadDetail : undefined}
        />
      )}

      {status === 'success' && crypto && (
        <article className="detail-card">
          <header className="detail-card__header">
            <div>
              <h2 id="detail-heading">
                {crypto.name} ({crypto.symbol})
              </h2>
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
          </header>

          <div className="form-field detail-currency-picker">
            <label htmlFor="detail-currency">Moneda de cotización:</label>
            <select
              id="detail-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
            >
              {ALLOWED_CURRENCIES.map((code) => (
                <option key={code} value={code}>
                  {SUPPORTED_CURRENCIES[code].label}
                </option>
              ))}
            </select>
          </div>

          <p className="detail-price">
            Cotización actual:{' '}
            <strong>{formatCryptoPrice(crypto.prices[currency], currency)}</strong>
          </p>

          <p className="detail-description">{crypto.description}</p>

          <dl className="detail-specs">
            <div>
              <dt>Identificador API:</dt>
              <dd>{crypto.id}</dd>
            </div>
            <div>
              <dt>Moneda seleccionada:</dt>
              <dd>{currencyInfo.label}</dd>
            </div>
          </dl>
        </article>
      )}
    </section>
  );
}