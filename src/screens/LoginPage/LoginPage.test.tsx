import { render, screen, fireEvent } from '@testing-library/react';
import LoginPage from './LoginPage';
import { BrowserRouter } from 'react-router-dom';
import { CurrentUserContext, type CurrentUserContextType } from '../../App';
import { vi } from 'vitest';

// Mock navigate function
const mockNavigate = vi.fn();

// Mock react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual<any>('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  };
});

// Mock CurrentUserContext value
const mockAuth: CurrentUserContextType = {
  auth: {
    currentUser: {
      id: '0',
      name: 'Test User',
      email: 'test@example.com',
      password: '123456',
      bookings: [],
    },
    isLoggedIn: false,
  },
  setAuth: vi.fn(),
};

const renderComponent = () => {
  render(
    <CurrentUserContext.Provider value={mockAuth}>
      <BrowserRouter>
        <LoginPage />
      </BrowserRouter>
    </CurrentUserContext.Provider>
  );
};

describe('LoginPage input tests', () => {
  test('renders all input fields', () => {
    renderComponent();

    expect(screen.getByPlaceholderText(/username/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/email/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/password/i)).toBeInTheDocument();
  });

  test('allows typing in username, email, and password inputs', () => {
    renderComponent();

    const usernameInput = screen.getByPlaceholderText(/username/i) as HTMLInputElement;
    const emailInput = screen.getByPlaceholderText(/email/i) as HTMLInputElement;
    const passwordInput = screen.getByPlaceholderText(/password/i) as HTMLInputElement;

    fireEvent.change(usernameInput, { target: { value: 'TestUser' } });
    fireEvent.change(emailInput, { target: { value: 'test@example.com' } });
    fireEvent.change(passwordInput, { target: { value: '123456' } });

    expect(usernameInput.value).toBe('TestUser');
    expect(emailInput.value).toBe('test@example.com');
    expect(passwordInput.value).toBe('123456');
  });

  test('login button is present', () => {
    renderComponent();

    const loginButton = screen.getByRole('button', { name: /login/i });
    expect(loginButton).toBeInTheDocument();
  });
});
