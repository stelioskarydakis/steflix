import { Suspense } from "react";
import Player from "@/components/pages/player/Player";
import { Loader2 } from "lucide-react";

const PlayerRoute = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-background">
          <Loader2
            className="h-12 w-12 animate-spin text-muted-foreground"
            aria-hidden
          />
          <span className="sr-only">Loading</span>
        </div>
      }
    >
      <Player />
    </Suspense>
  );
};

export default PlayerRoute;
