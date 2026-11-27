/**
 * The name label's width caps, kept apart from the label solver so the builder preview, which
 * draws the same label, does not download the solver (and the camera maths it imports).
 */

/** The label's normal width cap (design spec 5.5): the 36vw cap keeps room beside the picture. */
export const LABEL_MAX_WIDTH = 'min(var(--label-max-width, 11rem), 36vw)';
/** The cap while two labels are stacked (13.8): twice the token, never wider than the viewport less 16 px. */
export const LABEL_MAX_WIDTH_WIDE =
  'min(calc(2 * var(--label-max-width, 11rem)), calc(100vw - 16px))';
