import { useEffect, useMemo, useState } from 'react';
import { useClientContext } from '../context/ClientContext';
import { MetricsResponse, RangeOption } from '../types';
import { fetchMetrics } from './api';
import { RANGE_OPTIONS } from './dashboardConfig';

export const useDashboardSelection = (defaultRange: RangeOption = '30d') => {
  const { selectedClientId, clients } = useClientContext();
  const [range, setRange] = useState<RangeOption>(defaultRange);
  const [seed, setSeed] = useState<string | undefined>();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('paraty-range', range);
    }
  }, [range]);

  const selectedClient = useMemo(
    () => clients.find((c) => c.id === selectedClientId) ?? clients[0],
    [clients, selectedClientId],
  );

  const rangeLabel = useMemo(() => RANGE_OPTIONS.find((r) => r.value === range)?.label ?? '', [range]);

  return {
    selectedClient,
    selectedClientId,
    range,
    setRange,
    seed,
    setSeed,
    refreshSeed: () => setSeed(`${Date.now()}`),
    rangeLabel,
  };
};

export const useMetricsData = (hotelId: string | undefined, range: RangeOption, seed?: string) => {
  const [data, setData] = useState<MetricsResponse | undefined>();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!hotelId) return;
    let mounted = true;
    setLoading(true);
    setError(null);

    fetchMetrics(hotelId, range, seed)
      .then((res) => {
        if (!mounted) return;
        setData(res);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err instanceof Error ? err.message : 'Error inesperado');
      })
      .finally(() => mounted && setLoading(false));

    return () => {
      mounted = false;
    };
  }, [hotelId, range, seed]);

  const hotelName = hotelId ?? 'Hotel';

  return { data, loading, error, hotelName };
};
