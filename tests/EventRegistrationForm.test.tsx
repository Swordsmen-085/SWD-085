import { render, screen, fireEvent } from '@testing-library/react';
import EventRegistrationForm from '../src/components/EventRegistrationForm';

describe('EventRegistrationForm', () => {
  it('renders required fields', () => {
    render(<EventRegistrationForm />);
    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /inscribirme/i })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    render(<EventRegistrationForm />);
    fireEvent.click(screen.getByRole('button', { name: /inscribirme/i }));
    expect(await screen.findByText(/el nombre es obligatorio/i)).toBeInTheDocument();
    expect(await screen.findByText('Selecciona un evento.')).toBeInTheDocument();
  });
});
