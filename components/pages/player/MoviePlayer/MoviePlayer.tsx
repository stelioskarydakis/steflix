 "use client";

import VideoPlayer from "@/components/common/VideoPlayer/VideoPlayer";
import styles from "./MoviePlayer.module.css";

export type MoviePlayerData = {
  id: number;
  title: string;
  video_url: string;
};

type MoviePlayerProps = {
  movie: MoviePlayerData;
};

const MoviePlayer = ({ movie }: MoviePlayerProps) => {
  return (
    <div className={styles.wrapper} aria-label={`${movie.title} video player`}>
      <VideoPlayer
        options={{
          src: movie.video_url,
          autoplay: true,
          controls: true,
          muted: false,
          loop: false,
          playsInline: true,
          fluid: true,
        }}
        className={styles.video}
      />
    </div>
  );
};

export default MoviePlayer;

