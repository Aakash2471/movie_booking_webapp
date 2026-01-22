import { render, screen, fireEvent } from '@testing-library/react';
import SignUpPage from './SignUpPage';
import { BrowserRouter } from 'react-router-dom';



const renderComponent = () => {
  render(
    <BrowserRouter>
      <SignUpPage />
    </BrowserRouter>
  );
};

describe('SignUpPage input tests', () => {
  test('renders all input fields', () => {
    renderComponent();

    expect(screen.getByPlaceholderText(/firstName/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/lastName/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/create password/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/confirm password/i)).toBeInTheDocument();
  });

  test('allows typing in name and email inputs', () => {
    renderComponent();

    const firstNameInput = screen.getByPlaceholderText(/firstName/i) as HTMLInputElement;
    const lastNameInput = screen.getByPlaceholderText(/lastName/i) as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText(/email/i) as HTMLInputElement;

    fireEvent.change(firstNameInput, { target: { value: 'Aakash' } });
    fireEvent.change(lastNameInput, { target: { value: 'SR' } });
    fireEvent.change(emailInput, { target: { value: 'aakash@test.com' } });

    expect(firstNameInput.value).toBe('Aakash');
    expect(lastNameInput.value).toBe('SR');
    expect(emailInput.value).toBe('aakash@test.com');
  });

  test('allows typing in password fields', () => {
    renderComponent();

    const passwordInput = screen.getByPlaceholderText(/create password/i) as HTMLInputElement;
    const confirmPasswordInput = screen.getByPlaceholderText(/confirm password/i) as HTMLInputElement;

    fireEvent.change(passwordInput, { target: { value: 'password123' } });
    fireEvent.change(confirmPasswordInput, { target: { value: 'password123' } });

    expect(passwordInput.value).toBe('password123');
    expect(confirmPasswordInput.value).toBe('password123');
  });

  test('signup button is present', () => {
    renderComponent();

    const signUpButton = screen.getByRole('button', { name: /signup/i });
    expect(signUpButton).toBeInTheDocument();
  });
});
