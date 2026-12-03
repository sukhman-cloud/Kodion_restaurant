"use client";

// Which website package the visitor has picked. Shared by the packages
// section, the portfolio preview and the contact form, so a choice made in
// one place is already filled in when they reach the form.

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { PackageId } from "../data";

type Value = { pkg: PackageId | null; setPkg: (id: PackageId | null) => void };

const Ctx = createContext<Value>({ pkg: null, setPkg: () => {} });

export function PackageProvider({ children }: { children: ReactNode }) {
  const [pkg, setPkg] = useState<PackageId | null>(null);
  const value = useMemo(() => ({ pkg, setPkg }), [pkg]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const usePackage = () => useContext(Ctx);
