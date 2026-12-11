import { render, screen, fireEvent } from '@testing-library/react';
import MembershipForm from '../src/components/MembershipForm';

describe('MembershipForm', () => {
  it('renders required fields', () => {
    render(<MembershipForm />);
    expect(screen.getByLabelText(/nombre completo/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/correo electrónico/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /enviar solicitud/i })).toBeInTheDocument();
  });

  it('shows validation errors on empty submit', async () => {
    render(<MembershipForm />);
    fireEvent.click(screen.getByRole('button', { name: /enviar solicitud/i }));
    expect(await screen.findByText(/el nombre es obligatorio/i)).toBeInTheDocument();
    expect(await screen.findByText(/el correo es obligatorio/i)).toBeInTheDocument();
  });
});
