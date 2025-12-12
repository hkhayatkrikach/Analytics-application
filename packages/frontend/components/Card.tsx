import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
}

// Base card wrapper to enforce spacing and avoid layout collisions.
export default function Card({ children, className = '' }: CardProps) {
  return <div className={`rb-card ${className}`}>{children}</div>;
}
