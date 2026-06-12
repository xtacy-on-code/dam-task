"use client";

import { useState, useEffect } from "react";
import ResultCard from "@/components/ResultCard";
import LoadingState from "@/components/LoadingState";

export default function Home() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return loading ? <LoadingState /> : <ResultCard />;
}