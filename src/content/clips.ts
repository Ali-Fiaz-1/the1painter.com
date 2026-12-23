// Free Mixkit stock footage (see docs/MEDIA_CREDITS.md). Replace with client footage when available.
export type Clip = { src: string; poster: string };

export const clips: Record<string, Clip> = {
  "wall-painting": { src: "/media/hero-hd.mp4", poster: "/media/hero-poster.jpg" },
  "brush-wall": { src: "/media/room-hd.mp4", poster: "/media/room-poster.jpg" },
  "colour-fan": { src: "/media/clips/colour-fan.mp4", poster: "/media/clips/colour-fan.jpg" },
  "carpenter-drill": { src: "/media/clips/carpenter-drill.mp4", poster: "/media/clips/carpenter-drill.jpg" },
  "deck-frame": { src: "/media/clips/deck-frame.mp4", poster: "/media/clips/deck-frame.jpg" },
  "nail-repair": { src: "/media/clips/nail-repair.mp4", poster: "/media/clips/nail-repair.jpg" },
  sanding: { src: "/media/clips/sanding.mp4", poster: "/media/clips/sanding.jpg" },
  "house-framing": { src: "/media/clips/house-framing.mp4", poster: "/media/clips/house-framing.jpg" },
  planning: { src: "/media/clips/planning.mp4", poster: "/media/clips/planning.jpg" },
  brick: { src: "/media/clips/brick.mp4", poster: "/media/clips/brick.jpg" },
};
