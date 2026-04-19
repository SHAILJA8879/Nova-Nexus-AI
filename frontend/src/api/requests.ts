import { API_BASE_URL } from './config';

const REQ_URL = `${API_BASE_URL}/api/requests`;

export const requestApi = {
  create: async (token: string, data: { title: string, description: string }) => {
    const response = await fetch(REQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to create request');
    }

    return response.json();
  },

  getAll: async (token: string) => {
    const response = await fetch(REQ_URL, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`
      },
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to fetch requests');
    }

    return response.json();
  },

  respond: async (token: string, id: number, humanResponse: string) => {
    const response = await fetch(`${REQ_URL}/${id}/respond`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ humanResponse }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Failed to submit response');
    }

    return response.json();
  }
};
