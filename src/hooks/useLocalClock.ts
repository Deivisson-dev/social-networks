import { useEffect, useState } from 'react';

function formatArapiracaTime(): string {
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Maceio',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date());
  } catch {
    return '--:--';
  }
}

export function useLocalClock(): string {
  const [time, setTime] = useState<string>(formatArapiracaTime);

  useEffect(() => {
    const id = window.setInterval(() => {
      setTime(formatArapiracaTime());
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}
