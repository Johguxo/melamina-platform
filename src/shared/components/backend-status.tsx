import { useQuery } from '@tanstack/react-query';

interface HealthResponse {
  data: { status: string; uptime: number; timestamp: string };
  message: string;
}

function healthUrl(): string {
  const apiUrl = import.meta.env.VITE_API_URL ?? '';
  return apiUrl.replace(/\/api\/?$/, '') + '/health';
}

async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch(healthUrl());
  if (!res.ok) throw new Error(`Health check failed: ${res.status}`);
  return (await res.json()) as HealthResponse;
}

export default function BackendStatus() {
  const { data, isLoading, isError } = useQuery({
    queryKey: ['backend-health'],
    queryFn: fetchHealth,
    refetchInterval: 30_000,
  });

  const apiUrl = import.meta.env.VITE_API_URL ?? '(no VITE_API_URL)';

  let label = 'Conectando...';
  let dotClass = 'bg-amber-400 animate-pulse';
  let textClass = 'text-amber-700';

  if (!isLoading && !isError && data?.data?.status === 'ok') {
    label = 'Conectado al backend';
    dotClass = 'bg-emerald-500';
    textClass = 'text-emerald-700';
  } else if (isError) {
    label = 'Sin conexión al backend';
    dotClass = 'bg-rose-500';
    textClass = 'text-rose-700';
  }

  return (
    <div className="px-3 py-3 border-t border-slate-200 text-xs" title={apiUrl}>
      <div className="flex items-center gap-2">
        <span className={`inline-block w-2 h-2 rounded-full ${dotClass}`} />
        <span className={`font-medium ${textClass}`}>{label}</span>
      </div>
      <p className="text-slate-400 mt-1 truncate">{apiUrl}</p>
    </div>
  );
}
