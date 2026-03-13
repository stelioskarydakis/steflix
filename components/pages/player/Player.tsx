"use client";

import { useAuth } from "@/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

const Player = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { isAuthenticated, isLoading } = useAuth();
  const id = searchParams.get("id");

  useEffect(() => {
    if (isLoading) return;
    if (!isAuthenticated) {
      const from = `/player${id ? `?id=${id}` : ""}`;
      router.replace(`/login?from=${encodeURIComponent(from)}`);
    }
  }, [isAuthenticated, isLoading, router, id]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <p className="text-white/80">Loading...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-white/80 p-4">
      <p>Player — watching id: {id ?? "—"}</p>
    </div>
  );
};

export default Player;
