import { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CryptoList } from '../components/CryptoList';
import { SearchForm } from '../components/SearchForm';
import { StatusMessage } from '../components/StatusMessage';
import type { SearchFormValues } from '../schemas/searchSchema';
import { fetchAllCryptos } from '../services/cryptoService';
import { useFavoritesStore } from '../store/favoritesStore';
import type { CryptoId, CryptoItem, RequestStatus } from '../types/crypto';

const INITIAL_FILTERS: SearchFormValues = {
  query: '',
  currency: 'usd',
  onlyFavorites: false
};

export function HomePage() {
  const [searchParams] = useSearchParams();
  const [allCryptos, setAllCryptos] = useState<CryptoItem[]>([]);
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const [filters, setFilters] = useState<SearchFormValues>(INITIAL_FILTERS);
  const favoriteIds = useFavoritesStore((state) => state.favoriteIds);

  const requestIdRef = useRef<number>(0);

  const filterCryptos = (
    items: CryptoItem[],
    activeFilters: SearchFormValues,
    favorites: CryptoId[]
  ): CryptoItem[] => {
    const normalizedQuery = activeFilters.query.trim().toLowerCase();

    return items.filter((crypto) => {
      const matchesFavorite = !activeFilters.onlyFavorites || favorites.includes(crypto.id);
      const matchesQuery =
        normalizedQuery === '' ||
        crypto.name.toLowerCase().includes(normalizedQuery) ||
        crypto.symbol.toLowerCase().includes(normalizedQuery);

      return matchesFavorite && matchesQuery;
    });
  };

  const executeFetch = async (activeFilters: SearchFormValues) => {
    const currentRequestId = ++requestIdRef.current;
    setStatus('loading');
    setErrorMessage('');

    try {
      const demoMode = searchParams.get('demo');
      const items = await fetchAllCryptos(demoMode);

      if (currentRequestId !== requestIdRef.current) return;

      setAllCryptos(items);
      setFilters(activeFilters);

      const matching = filterCryptos(items, activeFilters, favoriteIds);
      setStatus(matching.length === 0 ? 'empty' : 'success');
    } catch (error: unknown) {
      if (currentRequestId !== requestIdRef.current) return;

      setAllCryptos([]);
      setErrorMessage(
        error instanceof Error ? error.message : 'Error inesperado al consultar la API.'
      );
      setStatus('error');
    }
  };

  const handleOnlyFavoritesChange = (checked: boolean) => {
    const updatedFilters = { ...filters, onlyFavorites: checked };
    setFilters(updatedFilters);

    if (allCryptos.length > 0) {
      const matching = filterCryptos(allCryptos, updatedFilters, favoriteIds);
      setStatus(matching.length === 0 ? 'empty' : 'success');
    }
  };

  const visibleCryptos = filterCryptos(allCryptos, filters, favoriteIds);
  const effectiveStatus: RequestStatus =
    status === 'success' && visibleCryptos.length === 0 ? 'empty' : status;

  return (
    <>
      <SearchForm
        initialValues={filters}
        isLoading={status === 'loading'}
        onSearchSubmit={executeFetch}
        onOnlyFavoritesChange={handleOnlyFavoritesChange}
      />

      <StatusMessage
        status={effectiveStatus}
        errorMessage={errorMessage}
        onRetry={() => executeFetch(filters)}
      />

      {effectiveStatus === 'success' && (
        <CryptoList cryptos={visibleCryptos} currency={filters.currency} />
      )}
    </>
  );
}