import { Suspense } from "react";
import Player from "@/components/pages/player/Player";

const PlayerRoute = () => {
  return (
    <Suspense fallback={<div aria-busy="true" aria-live="polite">Loading…</div>}>
      <Player />
    </Suspense>
  );
};

export default PlayerRoute;
