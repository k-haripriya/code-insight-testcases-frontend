"use client";

import { useHealthCheck } from "@/hooks/usehealthCheck";

export default function Home() {
  const { data, isLoading, isError } = useHealthCheck();

  console.log(data);

  return (
    <main style={{ padding: "40px" }}>
      <h1>Change-aware Regression Intelligence</h1>

      {isLoading && <p>Checking backend...</p>}

      {isError && <p>Backend connection failed.</p>}

      {data && <p>{data.message}</p>}
    </main>
  );
}
