import axios, { AxiosError } from 'axios';

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:9000';

const api = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  timeout: 10000, // 10sec
});

api.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject({ error: 'Request timed out!' });
    }
    return Promise.reject(error);
  },
);

export default api;

export function getAxiosErrorMessage(error: unknown): string {
  if (error instanceof AxiosError) {
    const data = error.response?.data as { error?: string; type?: string } | undefined;
    if (data?.error) return data.error;
  }
  return 'Something went wrong. Please try again later.';
}
