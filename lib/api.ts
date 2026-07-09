const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '';

export interface Movie {
  id?: number | string;
  title: string;
  rating?: string | number;
  genre?: string;
  year?: string | number;
  image?: string;
  [key: string]: any; // Allow other properties
}

export interface AuthResponse {
  token?: string;
  role?: string;
  user?: {
    id?: number | string;
    email?: string;
    role?: string;
    name?: string;
    surname?: string;
  };
  message?: string;
  [key: string]: any;
}

// Custom error to hold status
export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

// Utility to handle fetch requests
async function fetchApi<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  const headers = new Headers(options.headers || {});
  headers.set('Content-Type', 'application/json');
  
  // Do not send the token for auth endpoints to prevent 403 Forbidden 
  // errors if there is an old/expired token in localStorage
  if (token && !endpoint.startsWith('/api/auth/')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorMessage = 'An error occurred';
    try {
      const errorData = await response.json();
      errorMessage =
        errorData.message ||
        errorData.error ||
        errorData.detail ||
        response.statusText ||
        `Request failed with status ${response.status}`;
    } catch (e) {
      errorMessage = response.statusText || `Request failed with status ${response.status}`;
    }
    throw new ApiError(errorMessage, response.status);
  }

  // Handle empty responses
  if (response.status === 204 || response.headers.get('content-length') === '0') {
    return {} as T;
  }

  return response.json();
}

export const api = {
  // Auth
  login: (data: any): Promise<AuthResponse> => 
    fetchApi('/api/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  
  register: (data: any): Promise<AuthResponse> => 
    fetchApi('/api/auth/register', { method: 'POST', body: JSON.stringify(data) }),

  registerArtist: (data: any): Promise<AuthResponse> =>
    fetchApi('/api/auth/register/artist', { method: 'POST', body: JSON.stringify(data) }),

  // Public Movies
  getPublicMovies: (): Promise<Movie[]> => 
    fetchApi('/api/public/movies'),

  getPublicMovieById: (id: string | number): Promise<Movie> => 
    fetchApi(`/api/public/movies/${id}`),

  // Admin Movies
  createAdminMovie: (data: Movie): Promise<Movie> => 
    fetchApi('/api/admin/movies', { method: 'POST', body: JSON.stringify(data) }),

  deleteAdminMovie: (id: string | number): Promise<void> => 
    fetchApi(`/api/admin/movies/${id}`, { method: 'DELETE' }),
};
