import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { CryptoCard } from '../components/CryptoCard';
import { SUPPORTED_CRYPTOS } from '../types/crypto';

describe('Funcionalidad de Favoritos (Caso A)', () => {
  it('permite marcar y desmarcar una criptomoneda reflejando el cambio en la interfaz y localStorage', async () => {
    const user = userEvent.setup();
    const bitcoinItem = {
      ...SUPPORTED_CRYPTOS.bitcoin,
      prices: { usd: 95000, eur: 88000, ars: 110000000 }
    };

    render(
      <MemoryRouter>
        <CryptoCard crypto={bitcoinItem} currency="usd" />
      </MemoryRouter>
    );

    const favButton = screen.getByRole('button', { name: /destacar bitcoin/i });
    expect(favButton).toHaveAttribute('aria-pressed', 'false');
    expect(favButton).toHaveTextContent('☆ Destacar');

    await user.click(favButton);

    const activeButton = screen.getByRole('button', { name: /quitar bitcoin de destacados/i });
    expect(activeButton).toHaveAttribute('aria-pressed', 'true');
    expect(activeButton).toHaveTextContent('★ Destacado');
    expect(localStorage.getItem('pulso-abierto-favorites')).toContain('bitcoin');

    await user.click(activeButton);

    expect(screen.getByRole('button', { name: /destacar bitcoin/i })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });
});