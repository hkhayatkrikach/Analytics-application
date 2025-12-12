import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { fetchClientDetail, fetchClients } from '../lib/clientApi';
import { Client } from '../types';

interface ClientContextState {
  clients: Client[];
  selectedClientId: string | null;
  loading: boolean;
  error: string | null;
  setSelectedClientId: (id: string) => void;
  reload: () => void;
}

const ClientContext = createContext<ClientContextState | undefined>(undefined);

export const ClientProvider = ({ children }: { children: ReactNode }) => {
  const [clients, setClients] = useState<Client[]>([]);
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    setError(null);
    fetchClients()
      .then((data) => {
        setClients(data);
        const stored = typeof window !== 'undefined' ? window.localStorage.getItem('paraty-selected-client') : null;
        const defaultId = stored && data.find((c) => c.id === stored) ? stored : data[0]?.id ?? null;
        setSelectedClientId(defaultId);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Error inesperado'))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (selectedClientId && typeof window !== 'undefined') {
      window.localStorage.setItem('paraty-selected-client', selectedClientId);
    }
  }, [selectedClientId]);

  const value = useMemo(
    () => ({
      clients,
      selectedClientId,
      loading,
      error,
      setSelectedClientId,
      reload: load,
    }),
    [clients, selectedClientId, loading, error],
  );

  return <ClientContext.Provider value={value}>{children}</ClientContext.Provider>;
};

export const useClientContext = (): ClientContextState => {
  const ctx = useContext(ClientContext);
  if (!ctx) throw new Error('useClientContext debe usarse dentro de ClientProvider');
  return ctx;
};
