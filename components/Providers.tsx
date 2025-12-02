'use client';

import { CardProvider } from '@/context/CardContext';

export default function Providers({
  children
}: {
  children: React.ReactNode;
}) {
  return <CardProvider>{children}</CardProvider>;
}
