import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="not-found-page" aria-labelledby="not-found-heading">
      <h2 id="not-found-heading">404 — Página no encontrada</h2>
      <p>La dirección a la que intentaste acceder no existe dentro de Pulso Abierto.</p>
      <Link to="/" className="btn btn-primary">
        Ir a la página principal
      </Link>
    </section>
  );
}