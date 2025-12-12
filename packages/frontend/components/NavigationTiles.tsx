import Link from 'next/link';
import { NAV_ITEMS } from '../lib/dashboardConfig';

interface NavigationTilesProps {
  currentPath: string;
}

export default function NavigationTiles({ currentPath }: NavigationTilesProps) {
  return (
    <div className="rb-nav-tiles">
      {NAV_ITEMS.filter((item) => item.href !== '/').map((item) => {
        const isActive = currentPath.startsWith(item.href);
        return (
          <Link key={item.href} href={item.href} className={`rb-nav-tile ${isActive ? 'is-active' : ''}`}>
            <div className="rb-nav-tile__badge">Abrir</div>
            <h3>{item.label}</h3>
            <p>{item.description}</p>
          </Link>
        );
      })}
    </div>
  );
}
