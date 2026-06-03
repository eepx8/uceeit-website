import styled, { css } from 'styled-components'
import { media } from '@/styles/breakpoints'

export const HeroGraphLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 1;
  pointer-events: none;
  display: none;
  overflow: visible;
  contain: layout style paint;

  ${media.md} {
    display: block;
  }
`

export const GraphNode = styled.div<{
  $top?: string
  $right?: string
  $bottom?: string
  $left?: string
}>`
  position: absolute;
  top: ${({ $top }) => $top ?? 'auto'};
  right: ${({ $right }) => $right ?? 'auto'};
  bottom: ${({ $bottom }) => $bottom ?? 'auto'};
  left: ${({ $left }) => $left ?? 'auto'};
  overflow: visible;
`

export const GraphNodeInner = styled.div<{
  $anchor: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
}>`
  position: relative;
  transform: scale(1.2);
  transform-origin: ${({ $anchor }) => {
    switch ($anchor) {
      case 'top-right':
        return 'top right'
      case 'bottom-left':
        return 'bottom left'
      case 'bottom-right':
        return 'bottom right'
      default:
        return 'top left'
    }
  }};
`

export const GraphNodeContent = styled.div`
  position: relative;
  z-index: 2;
`

export const LoanCard = styled.div`
  position: relative;
  z-index: 2;
  width: 248px;
  padding: 14px 16px 16px;
  background: var(--color-background);
  border: 1.5px solid rgba(35, 70, 221, 0.35);
  border-radius: 14px;
  box-shadow: var(--shadow-graph-card);
`

export const LoanTitle = styled.p`
  margin: 0 0 6px;
  font-family: var(--font-primary);
  font-size: 15px;
  font-weight: var(--font-weight-semibold);
  line-height: 1.25;
  color: #2346dd;
`

export const LoanMeta = styled.p`
  margin: 0 0 8px;
  font-family: var(--font-primary);
  font-size: 12px;
  font-weight: var(--font-weight-medium);
  line-height: 1.2;
  color: var(--color-text-muted);
`

export const LoanDescription = styled.p`
  margin: 0;
  font-family: var(--font-primary);
  font-size: 11px;
  line-height: 1.35;
  color: var(--color-text-muted);
`

export const EntityCard = styled.div<{ $accent: 'green' | 'grey' | 'orange' }>`
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 220px;
  padding: 12px 16px;
  background: var(--color-background);
  border: 1.5px solid
    ${({ $accent }) => {
      switch ($accent) {
        case 'green':
          return 'rgba(53, 150, 106, 0.45)'
        case 'orange':
          return '#E09527'
        default:
          return 'rgba(36, 36, 36, 0.12)'
      }
    }};
  border-radius: 14px;
  box-shadow: var(--shadow-graph-card);
`

export const IconSquare = styled.div<{ $accent: 'green' | 'orange' | 'grey' }>`
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid
    ${({ $accent }) => {
      switch ($accent) {
        case 'green':
          return 'rgba(86, 209, 151, 0.8)'
        case 'orange':
          return 'rgba(249, 216, 174, 0.8)'
        default:
          return 'rgba(36, 36, 36, 0.12)'
      }
    }};
  background: ${({ $accent }) => {
    switch ($accent) {
      case 'green':
        return 'rgba(217, 249, 230, 0.45)'
      case 'orange':
        return 'rgba(252, 238, 215, 0.55)'
      default:
        return 'rgba(36, 36, 36, 0.04)'
    }
  }};
  color: ${({ $accent }) => {
    switch ($accent) {
      case 'green':
        return '#35966A'
      case 'orange':
        return '#E09527'
      default:
        return '#78716c'
    }
  }};
`

export const EntityInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
`

export const EntityName = styled.span`
  font-family: var(--font-primary);
  font-size: var(--font-size-base);
  font-weight: var(--font-weight-semibold);
  line-height: 1.2;
  color: var(--color-text);
`

export const EntityType = styled.span<{ $accent?: 'green' | 'grey' }>`
  font-family: var(--font-primary);
  font-size: 10px;
  font-weight: var(--font-weight-bold);
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ $accent }) =>
    $accent === 'green' ? '#35966A' : 'var(--color-text-muted)'};
`

export const IndividualWrap = styled.div`
  position: relative;
  z-index: 2;
  padding: 10px;
`

export const IndividualDashed = styled.div`
  position: absolute;
  inset: 0;
  border: 1.5px dashed #e09527;
  border-radius: 16px;
  pointer-events: none;
`

export const AiBadge = styled.span`
  position: absolute;
  top: -2px;
  right: -2px;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: 50%;
  background: #e09527;
  color: #fff;
  font-family: var(--font-primary);
  font-size: 10px;
  font-weight: var(--font-weight-bold);
  letter-spacing: 0.02em;
`

export const ConnectorDot = styled.span<{
  $color?: string
  $edge?: 'top' | 'bottom'
}>`
  position: absolute;
  left: 50%;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({ $color }) => $color ?? '#242424'};
  box-shadow: 0 0 0 2px var(--color-background);
  z-index: 3;

  ${({ $edge = 'bottom' }) =>
    $edge === 'top'
      ? css`
          top: 0;
          transform: translate(-50%, -50%);
        `
      : css`
          bottom: 0;
          transform: translate(-50%, 50%);
        `}
`

export const GraphLineSvg = styled.svg`
  position: absolute;
  z-index: 1;
  overflow: visible;
  pointer-events: none;
`

export const pillTextStyle: React.CSSProperties = {
  fontFamily: 'var(--font-primary)',
  fontSize: 17,
  fontWeight: 600,
  fill: 'var(--color-text)',
}

export const PILL_WIDTH = 64
export const PILL_HEIGHT = 36
export const PILL_RX = 18

export function pillCenterRect(cx: number, cy: number) {
  return {
    x: cx - PILL_WIDTH / 2,
    y: cy - PILL_HEIGHT / 2,
    width: PILL_WIDTH,
    height: PILL_HEIGHT,
    rx: PILL_RX,
  }
}
