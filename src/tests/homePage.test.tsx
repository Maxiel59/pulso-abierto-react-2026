import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { HomePage } from '../pages/HomePage';

describe('Flujo de consulta en HomePage (Casos B y C)', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('muestra resultados exitosos en la moneda elegida (Caso B)', async () => {
    const user = userEvent.setup();

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce({
      ok: true,
      json: async () => ({
        bitcoin: { usd: 95000, eur: 88000, ars: 110000000 },
        ethereum: { usd: 3200, eur: 2950, ars: 3700000 },
        solana: { usd: 180, eur: 165, ars: 210000 }
      })
    } as Response);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    await user.selectOptions(screen.getByLabelText(/moneda de cotización/i), 'eur');
    await user.click(screen.getByRole('button', { name: /consultar cotizaciones/i }));

    expect(await screen.findByText(/Bitcoin/i)).toBeInTheDocument();
    expect(screen.getByText(/€88\.000,00 EUR/i)).toBeInTheDocument();
    expect(screen.getByText(/Ethereum/i)).toBeInTheDocument();
    expect(screen.getByText(/Solana/i)).toBeInTheDocument();
  });

  it('muestra mensaje de error y permite reintentar con éxito (Caso C)', async () => {
    const user = userEvent.setup();

    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce({
        ok: false,
        status: 500,
        statusText: 'Internal Server Error'
      } as Response)
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({
          bitcoin: { usd: 96000, eur: 89000, ars: 112000000 },
          ethereum: { usd: 3300, eur: 3050, ars: 3850000 },
          solana: { usd: 190, eur: 175, ars: 220000 }
        })
      } as Response);

    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    await user.click(screen.getByRole('button', { name: /consultar cotizaciones/i }));

    expect(await screen.findByText(/Error del servidor: 500/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reintentar consulta/i }));

    expect(await screen.findByText(/US\$96,000\.00 USD/i)).toBeInTheDocument();
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});