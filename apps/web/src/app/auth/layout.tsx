import type { ReactNode } from 'react';
import Auth from '@/components/auth/Auth';

export default function AuthLayout({ children }: { children: ReactNode }) {
  return <Auth>
    {children}
  </Auth>;
}
