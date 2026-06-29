"use client";

import { useEffect } from "react";
import { useDataStore } from "@/lib/data-store";

export function DataInitializer() {
  const initData = useDataStore((state) => state.initData);

  useEffect(() => {
    initData();
  }, [initData]);

  return null;
}
