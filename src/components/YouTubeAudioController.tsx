import React, { useEffect, useRef } from 'react';

interface YouTubeAudioControllerProps {
  videoId: string;
  startSeconds?: number;
  isPlaying: boolean;
  volume: number;
  onTimeUpdate: (currentTime: number, duration: number) => void;
  onEnded: () => void;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export const YouTubeAudioController: React.FC<YouTubeAudioControllerProps> = ({
  videoId,
  startSeconds = 0,
  isPlaying,
  volume,
  onTimeUpdate,
  onEnded
}) => {
  const playerRef = useRef<any>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const intervalRef = useRef<any>(null);

  useEffect(() => {
    // Function to instantiate YouTube Player
    const createPlayer = () => {
      if (!window.YT || !window.YT.Player) return;

      if (playerRef.current) {
        playerRef.current.destroy();
      }

      playerRef.current = new window.YT.Player('yt-hidden-player', {
        height: '180',
        width: '320',
        videoId: videoId,
        playerVars: {
          autoplay: isPlaying ? 1 : 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          modestbranding: 1,
          rel: 0,
          start: startSeconds
        },
        events: {
          onReady: (event: any) => {
            event.target.setVolume(volume * 100);
            if (isPlaying) {
              event.target.playVideo();
            }
          },
          onStateChange: (event: any) => {
            if (window.YT && event.data === window.YT.PlayerState.ENDED) {
              onEnded();
            }
          }
        }
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = () => {
        createPlayer();
      };
    }

    return () => {
      if (playerRef.current && playerRef.current.destroy) {
        playerRef.current.destroy();
      }
    };
  }, [videoId]);

  // Handle Play / Pause updates
  useEffect(() => {
    if (!playerRef.current || typeof playerRef.current.playVideo !== 'function') return;

    try {
      if (isPlaying) {
        playerRef.current.playVideo();
      } else {
        playerRef.current.pauseVideo();
      }
    } catch {
      // Ignored
    }
  }, [isPlaying]);

  // Handle Volume updates
  useEffect(() => {
    if (playerRef.current && typeof playerRef.current.setVolume === 'function') {
      try {
        playerRef.current.setVolume(volume * 100);
      } catch {
        // Ignored
      }
    }
  }, [volume]);

  // Start Time Update Polling Interval
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      if (
        playerRef.current &&
        typeof playerRef.current.getCurrentTime === 'function' &&
        typeof playerRef.current.getDuration === 'function'
      ) {
        try {
          const curr = playerRef.current.getCurrentTime() || 0;
          const dur = playerRef.current.getDuration() || 300;
          onTimeUpdate(curr, dur);
        } catch {
          // Player loading state
        }
      }
    }, 500);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [onTimeUpdate]);

  return (
    <div className="sr-only opacity-0 pointer-events-none fixed bottom-0 left-0" ref={containerRef}>
      <div id="yt-hidden-player"></div>
    </div>
  );
};
