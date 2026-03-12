import { Suspense } from "react";
import Player from "@/components/pages/player/Player";

const PlayerRoute = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-black flex items-center justify-center">
          <p className="text-white/80">Loading...</p>
        </div>
      }
    >
      <Player />
    </Suspense>
  );
};

export default PlayerRoute;
