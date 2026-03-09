"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("Loading...");

  useEffect(() => {
    fetch("http://localhost:4000/ai-health")
      .then(res => res.json())
      .then(data => setMessage(data.status))
      .catch(() => setMessage("Failed to connect"));
  }, []);

  return (
    <main className="flex h-screen items-center justify-center">
      <h1 className="text-3xl font-bold">{message}</h1>
    </main>
  );
}
