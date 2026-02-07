export interface Gradient {
  from: string;
  to: string;
}

export const gradients: Gradient[] = [
  {
    from: 'oklch(0.95 0.05 15)',    // soft blush
    to: 'oklch(0.92 0.08 30)',      // warm peach
  },
  {
    from: 'oklch(0.93 0.06 350)',   // pale rose
    to: 'oklch(0.90 0.10 20)',      // coral pink
  },
  {
    from: 'oklch(0.96 0.04 45)',    // cream
    to: 'oklch(0.91 0.09 60)',      // soft apricot
  },
  {
    from: 'oklch(0.94 0.05 320)',   // lavender blush
    to: 'oklch(0.89 0.11 340)',     // dusty rose
  },
  {
    from: 'oklch(0.97 0.03 80)',    // pale yellow
    to: 'oklch(0.93 0.07 50)',      // peachy cream
  },
  {
    from: 'oklch(0.92 0.07 10)',    // salmon pink
    to: 'oklch(0.88 0.12 25)',      // warm coral
  },
];
