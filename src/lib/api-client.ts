import { API_BASE_URL } from '@/config/constants';
import { ApiResponse } from '@/types';

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Get authorization header
   */
   private async getAuthHeader(): Promise<Record<string, string>> {
    let token: string | undefined;

    if (typeof window === 'undefined') {
      // SERVER SIDE: Use next/headers
      const { cookies } = await import('next/headers');
      const cookieStore = await cookies();
      token = cookieStore.get('auth_token')?.value;
    } else {
      // CLIENT SIDE: Get from cookies (not localStorage)
      token = document.cookie
        .split('; ')
        .find((row) => row.startsWith('auth_token='))
        ?.split('=')[1];
    }

    return token ? { Authorization: `Bearer ${token}` } : {};
  }

  /**
   * Make HTTP GET request
   */
  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const url = this.buildUrl(endpoint);
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          ...await this.getAuthHeader(),
        },
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to fetch data',
      };
    }
  }

  /**
   * Make HTTP POST request
   */
  async post<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const url = this.buildUrl(endpoint);
      const body = data instanceof FormData ? data : JSON.stringify(data);
      
      const headers: Record<string, string> = {
        ...await this.getAuthHeader(),

      };

      // Don't set Content-Type for FormData
      if (!(data instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
      }

      const response = await fetch(url, {
        method: 'POST',
        headers,
        body,
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to post data',
      };
    }
  }

  /**
   * Make HTTP PUT request
   */
  async put<T>(endpoint: string, data?: any): Promise<ApiResponse<T>> {
    try {
      const url = this.buildUrl(endpoint);
      const body = data instanceof FormData ? data : JSON.stringify(data);

      const headers: Record<string, string> = {
        ...await this.getAuthHeader(),
      };

      if (!(data instanceof FormData)) {
        headers['Content-Type'] = 'application/json';
      }

      const response = await fetch(url, {
        method: 'PUT',
        headers,
        body,
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to update data',
      };
    }
  }

  /**
   * Make HTTP DELETE request
   */
  async delete<T>(endpoint: string): Promise<ApiResponse<T>> {
    try {
      const url = this.buildUrl(endpoint);
      const response = await fetch(url, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          ...await this.getAuthHeader(),
        },
      });

      return this.handleResponse<T>(response);
    } catch (error) {
      return {
        success: false,
        message: error instanceof Error ? error.message : 'Failed to delete data',
      };
    }
  }

  /**
   * Build full URL from endpoint
   */
  private buildUrl(endpoint: string): string {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    return `${this.baseUrl}${cleanEndpoint}`;
  }

  /**
   * Handle HTTP response
   */
  private async handleResponse<T>(response: Response): Promise<ApiResponse<T>> {
    const contentType = response.headers.get('content-type');
    let data: any;

    try {
      data = contentType?.includes('application/json')
        ? await response.json()
        : await response.text();
    } catch {
      data = null;
    }

    if (!response.ok) {
      return {
        success: false,
        message: data?.message || `HTTP ${response.status}`,
        errors: data?.errors,
      };
    }

    return {
      success: true,
      data: data?.data || data,
      message: data?.message || 'Success',
    };
  }
}

export const apiClient = new ApiClient();
