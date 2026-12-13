import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { CryptoDetailPage } from './pages/CryptoDetailPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { useFavoritesStore } from './store/favoritesStore';

export function App() {
  const favoritesCount = useFavoritesStore((state) => state.favoriteIds.length);

  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="main-header">
          <div className="container">
            <h1>
              <Link to="/" className="brand-link">
                Pulso Abierto
              </Link>
            </h1>
            <p>
              Cotizaciones en tiempo real · Favoritos guardados: <strong>{favoritesCount}</strong>
            </p>
          </div>
        </header>

        <main className="main-content container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/criptomonedas/:id" element={<CryptoDetailPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        <footer className="main-footer">
          <div className="container">
            <p>
              Datos provistos por la API pública de{' '}
              <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer">
                CoinGecko
              </a>
              .
            </p>
            <p>&copy; Pulso Abierto — Módulo 3</p>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;