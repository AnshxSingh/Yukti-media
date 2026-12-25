'use client';

import { createContext, useContext, useState } from 'react';

const Reference = createContext<{ title: string; select: (title: string) => void } | null>(null);

export function ProjectReference({ children }: { children: React.ReactNode }) {
  const [title, select] = useState('');
  return <Reference.Provider value={{ title, select }}>{children}</Reference.Provider>;
}

export function useProjectReference() {
  const reference = useContext(Reference);
  if (!reference) throw new Error('ProjectReference is missing');
  return reference;
}
