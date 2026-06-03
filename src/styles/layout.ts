import { css } from 'styled-components'

/** Matches nav bar width: gutter on the viewport, content up to layout max. */
export const layoutContainer = css`
  width: min(var(--layout-max-width), calc(100vw - 2 * var(--layout-gutter)));
  margin-left: auto;
  margin-right: auto;
`
