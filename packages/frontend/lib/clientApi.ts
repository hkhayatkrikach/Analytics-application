import { Client } from '../types';

const clientEndpoint = '/api/clients';

const handleErrors = async (res: Response, endpoint: string) => {
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Fallo en ${endpoint}: ${res.status} ${res.statusText} · ${text}`);
  }
};

export const fetchClients = async (category?: 'Premium' | 'Gold'): Promise<Client[]> => {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  const endpoint = `${clientEndpoint}?${params.toString()}`;
  const res = await fetch(endpoint);
  await handleErrors(res, endpoint);
  return res.json();
};

export const fetchClientDetail = async (id: string): Promise<Client> => {
  const endpoint = `${clientEndpoint}/${id}`;
  const res = await fetch(endpoint);
  await handleErrors(res, endpoint);
  return res.json();
};
