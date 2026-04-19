import { API_BASE_URL } from './config';

const AUTH_URL = `${API_BASE_URL}/api/auth`;

export const authApi = {
  login: async (credentials: Record<string, string>) => {
    const response = await fetch(`${AUTH_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credentials),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to login');
    }
    
    return response.json();
  },

  register: async (userData: Record<string, string>) => {
    const response = await fetch(`${AUTH_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to register');
    }
    
    return response.json();
  },

  verify: async (token: string) => {
    const response = await fetch(`${AUTH_URL}/me`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Verification failed');
    }

    return response.json();
  }
};
