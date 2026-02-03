import { apiClient } from '@/lib/api-client';
import { LoginCredentials, SignUpCredentials, AuthResponse, User } from '@/types';

class AuthService {
  /**
   * Sign in user with email and password
   */
    async signIn(credentials: LoginCredentials) {
    // Note: We don't set localStorage here anymore!
    // We return the response to the Server Action to handle cookies.
    return await apiClient.post<AuthResponse>('/auth/login', credentials);
  }

  /**
   * Sign up new user
   */
   async signUp(data: SignUpCredentials) {
    return await apiClient.post<AuthResponse>('/auth/register', data);
  }

  /**
   * Sign out current user
   */
  async signOut(): Promise<void> {
    try {
      await apiClient.post('/auth/signout', {});
    } finally {
      localStorage.removeItem('authToken');
      localStorage.removeItem('user');
    }
  }

  /**
   * Get current user from localStorage
   */
  getCurrentUser(): User | null {
    if (typeof window === 'undefined') return null;
    
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('authToken');
  }

  /**
   * Get auth token
   */
  getToken(): string | null {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem('authToken');
  }

  /**
   * Refresh auth token
   */
  async refreshToken(): Promise<boolean> {
    try {
      const response = await apiClient.post<{ token: string }>('/auth/refresh', {});
      
      if (response.data?.token) {
        localStorage.setItem('authToken', response.data.token);
        return true;
      }
      return false;
    } catch {
      this.signOut();
      return false;
    }
  }
}

export const authService = new AuthService();
