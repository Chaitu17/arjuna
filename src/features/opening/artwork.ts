/**
 * Maps the master landing artwork onto the screen.
 *
 * The opening's figures are crops of a single 473x1024 poster rather than drawn
 * shapes. Because all three layers come from one image, they only look right if
 * they stay in register with each other — so every layer is positioned from the
 * same source coordinates and one shared scale factor, never tuned individually.
 * Nudging a figure means changing its crop box here *and* in
 * `scripts/build-branding-assets.sh`, which is what actually produces the PNGs.
 */

/** Master artwork size, and the crop boxes taken from it, in poster pixels. */
export const SOURCE = {
  poster: { w: 473, h: 1024 },
  /** The lit scene: a blurred glow field the figures are composited over. */
  backdrop: { x: 0, y: 60, w: 473, h: 460 },
  /** Krishna: crown and peacock feather down to the flute. */
  krishna: { x: 116, y: 84, w: 214, h: 208 },
  /** Arjuna: topknot down to the seated base, including the bow. */
  arjuna: { x: 112, y: 282, w: 260, h: 220 },
} as const;

/**
 * Poster width as a multiple of screen width.
 *
 * Above 1 so the poster bleeds off both sides, which crops the master's dark
 * outer margins and reads as a cinematic framing rather than a picture pasted
 * onto the screen. Raising it much further pushes Krishna's crown under the
 * notch, since the composition is anchored from the bottom.
 */
const POSTER_W = 1.44;

/** Where Arjuna's seated base rests, as a fraction of screen height. */
const GROUND_Y = 0.7;

export interface Placement {
  left: number;
  top: number;
  width: number;
  height: number;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Resolves every layer's on-screen box for a given viewport.
 *
 * Anchored on Arjuna's base rather than on the poster's centre: he is the
 * lowest element, so anchoring him keeps the composition clear of the wordmark
 * on short screens instead of letting it slide off the bottom.
 */
export const layout = (width: number, height: number) => {
  const scale = (POSTER_W * width) / SOURCE.poster.w;
  const originX = width / 2 - (SOURCE.poster.w / 2) * scale;
  const originY = GROUND_Y * height - (SOURCE.arjuna.y + SOURCE.arjuna.h) * scale;

  const place = (box: Box): Placement => ({
    left: originX + box.x * scale,
    top: originY + box.y * scale,
    width: box.w * scale,
    height: box.h * scale,
  });

  return {
    scale,
    backdrop: place(SOURCE.backdrop),
    krishna: place(SOURCE.krishna),
    arjuna: place(SOURCE.arjuna),
  };
};
