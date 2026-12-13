import type { RequestStatus } from '../types/crypto';

interface StatusMessageProps {
  status: RequestStatus;
  errorMessage?: string;
  onRetry?: () => void;
}

export function StatusMessage({ status, errorMessage, onRetry }: StatusMessageProps) {
  if (status === 'success') return null;

  return (
    <section className="status-container" aria-live="polite" aria-atomic="true">
      {status === 'idle' && (
        <div className="status-message status-info">
          <p>
            Completa los filtros (opcional) y presiona <strong>"Consultar Cotizaciones"</strong> para obtener precios en tiempo real.
          </p>
        </div>
      )}

      {status === 'loading' && (
        <div className="status-message status-loading">
          <span className="spinner" aria-hidden="true" />
          <p>Cargando información del mercado, por favor espere...</p>
        </div>
      )}

      {status === 'empty' && (
        <div className="status-message status-warning">
          <p>No se encontraron criptomonedas que coincidan con los criterios seleccionados.</p>
        </div>
      )}

      {status === 'error' && (
        <div className="status-message status-danger">
          <p>{errorMessage || 'Ocurrió un problema al conectar con el servicio de cotización.'}</p>
          {onRetry && (
            <button type="button" className="btn btn-secondary" onClick={onRetry}>
              Reintentar consulta
            </button>
          )}
        </div>
      )}
    </section>
  );
}