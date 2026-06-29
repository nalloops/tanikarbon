"use client";

import { useEffect } from "react";
import { useDataStore } from "@/lib/data-store";

export function DataInitializer() {
  const initData = useDataStore((s) => s.initData);
  useEffect(() => { initData(); }, [initData]);
  return null;
}
