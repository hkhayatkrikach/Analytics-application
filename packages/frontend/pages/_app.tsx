import type { AppProps } from 'next/app';
import { ClientProvider } from '../context/ClientContext';
import '../styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ClientProvider>
      <Component {...pageProps} />
    </ClientProvider>
  );
}
