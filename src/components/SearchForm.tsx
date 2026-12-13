import { type FormEvent, useState } from 'react';
import { ALLOWED_CURRENCIES, type SearchFormValues, searchSchema } from '../schemas/searchSchema';
import { SUPPORTED_CURRENCIES } from '../types/crypto';

interface SearchFormProps {
  initialValues: SearchFormValues;
  isLoading: boolean;
  onSearchSubmit: (values: SearchFormValues) => void;
  onOnlyFavoritesChange?: (checked: boolean) => void;
}

export function SearchForm({
  initialValues,
  isLoading,
  onSearchSubmit,
  onOnlyFavoritesChange
}: SearchFormProps) {
  const [query, setQuery] = useState<string>(initialValues.query);
  const [currency, setCurrency] = useState<SearchFormValues['currency']>(initialValues.currency);
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(initialValues.onlyFavorites);
  const [prevInitialOnlyFavorites, setPrevInitialOnlyFavorites] = useState<boolean>(
    initialValues.onlyFavorites
  );
  const [errors, setErrors] = useState<{ query?: string; currency?: string }>({});

  if (initialValues.onlyFavorites !== prevInitialOnlyFavorites) {
    setPrevInitialOnlyFavorites(initialValues.onlyFavorites);
    setOnlyFavorites(initialValues.onlyFavorites);
  }

  const handleOnlyFavoritesToggle = (checked: boolean) => {
    setOnlyFavorites(checked);
    onOnlyFavoritesChange?.(checked);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const parsed = searchSchema.safeParse({ query, currency, onlyFavorites });

    if (!parsed.success) {
      const fieldErrors = parsed.error.flatten().fieldErrors;
      setErrors({
        query: fieldErrors.query?.[0],
        currency: fieldErrors.currency?.[0]
      });
      return;
    }

    setErrors({});
    onSearchSubmit(parsed.data);
  };

  return (
    <section className="search-section" aria-labelledby="search-heading">
      <h2 id="search-heading" className="sr-only">
        Panel de Consulta y Filtrado
      </h2>

      <form className="crypto-form" onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-field">
            <label htmlFor="crypto-query">Buscar por nombre o símbolo:</label>
            <input
              id="crypto-query"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ej: Bitcoin, ETH..."
              aria-invalid={Boolean(errors.query)}
              aria-describedby={errors.query ? 'query-error' : undefined}
            />
            {errors.query && (
              <span id="query-error" className="field-error" role="alert">
                ⚠ {errors.query}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="crypto-currency">Moneda de cotización:</label>
            <select
              id="crypto-currency"
              value={currency}
              onChange={(e) => setCurrency(e.target.value as SearchFormValues['currency'])}
              aria-invalid={Boolean(errors.currency)}
              aria-describedby={errors.currency ? 'currency-error' : undefined}
            >
              {ALLOWED_CURRENCIES.map((code) => (
                <option key={code} value={code}>
                  {SUPPORTED_CURRENCIES[code].label}
                </option>
              ))}
            </select>
            {errors.currency && (
              <span id="currency-error" className="field-error" role="alert">
                ⚠ {errors.currency}
              </span>
            )}
          </div>
        </div>

        <div className="form-checkbox">
          <input
            id="only-favorites"
            type="checkbox"
            checked={onlyFavorites}
            onChange={(e) => handleOnlyFavoritesToggle(e.target.checked)}
          />
          <label htmlFor="only-favorites">Mostrar solo favoritos</label>
        </div>

        <button type="submit" className="btn btn-primary" disabled={isLoading} aria-busy={isLoading}>
          {isLoading ? 'Consultando...' : 'Consultar Cotizaciones'}
        </button>
      </form>
    </section>
  );
}
