'use client';
import { createContext, useContext, useState, useCallback } from 'react';

const NavContext = createContext({ open: false, toggle: () => {}, close: () => {} });

export function NavProvider({ children }) {
  const [open, setOpen] = useState(false);
  const toggle = useCallback(() => setOpen((v) => !v), []);
  const close = useCallback(() => setOpen(false), []);
  return <NavContext.Provider value={{ open, toggle, close }}>{children}</NavContext.Provider>;
}

export function useNav() {
  return useContext(NavContext);
}
