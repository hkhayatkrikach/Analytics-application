import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';
import { ClientCard } from '../../components/ClientCard';
import { Nav } from '../../components/Nav';
import { api } from '../../lib/api';
import { Client } from '../../types';

export default function ClientsPage() {
  const router = useRouter();
  const [clients, setClients] = useState<Client[]>([]);
  const [name, setName] = useState('Nuevo Hotel');
  const [domain, setDomain] = useState('hotel-demo.com');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      router.push('/');
      return;
    }
    api.listClients(token).then(setClients);
  }, [router]);

  const handleCreate = async () => {
    const token = localStorage.getItem('token');
    if (!token) return;
    const created = await api.createClient(token, { name, domain });
    setClients((prev) => [...prev, created]);
  };

  const logout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  return (
    <main>
      <Nav onLogout={logout} />
      <h2>Clientes</h2>
      <div className="card">
        <h3>Crear cliente</h3>
        <label>Nombre</label>
        <input value={name} onChange={(e) => setName(e.target.value)} />
        <label>Dominio</label>
        <input value={domain} onChange={(e) => setDomain(e.target.value)} />
        <button className="button" onClick={handleCreate}>
          Guardar
        </button>
      </div>
      {clients.map((client) => (
        <ClientCard key={client.id} client={client} />
      ))}
    </main>
  );
}
