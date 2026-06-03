import styled, { css } from 'styled-components'

export type ButtonVariant = 'primary' | 'outline-muted'
export type ButtonSize = 'sm' | 'md' | 'lg'

const sizeStyles = {
  sm: css`
    font-size: var(--font-size-xs);
    padding: var(--spacing-sm) var(--spacing-md);
    min-height: 34px;
  `,
  md: css`
    font-size: var(--font-size-sm);
    padding: 10px 20px;
    min-height: 40px;
  `,
  lg: css`
    font-size: var(--font-size-base);
    padding: 16px 32px;
    min-height: 52px;
  `,
}

const variantStyles = {
  primary: css`
    color: var(--color-background);
    background: var(--color-primary);
    border: 1px solid var(--color-primary);

    &:hover {
      opacity: 0.9;
    }
  `,
  'outline-muted': css`
    color: var(--color-text-muted);
    background: transparent;
    border: 1px solid var(--color-text-muted);

    &:hover {
      color: var(--color-text);
      border-color: var(--color-text);
    }
  `,
}

export const ButtonText = styled.span`
  display: inline-block;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
`

export const ButtonArrow = styled.span`
  display: inline-block;
  transition: transform 0.25s cubic-bezier(0.4, 0, 0.2, 1);
`

const buttonBaseStyles = css`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--spacing-sm);
  font-family: var(--font-primary);
  font-weight: var(--font-weight-medium);
  line-height: 1;
  letter-spacing: -0.01em;
  border-radius: 9999px;
  cursor: pointer;
  text-decoration: none;
  transition: background-color var(--transition-fast), color var(--transition-fast),
    border-color var(--transition-fast), opacity var(--transition-fast);

  &:hover ${ButtonText} {
    transform: translateX(-2px);
  }

  &:hover ${ButtonArrow} {
    transform: translateX(3px);
  }
`

export const StyledButton = styled.button<{
  $variant: ButtonVariant
  $size: ButtonSize
  $fullWidth?: boolean
}>`
  ${buttonBaseStyles}
  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
  ${({ $fullWidth }) => $fullWidth && css`width: 100%;`}
`

export const StyledButtonLink = styled.a<{
  $variant: ButtonVariant
  $size: ButtonSize
  $fullWidth?: boolean
}>`
  ${buttonBaseStyles}
  ${({ $size }) => sizeStyles[$size]}
  ${({ $variant }) => variantStyles[$variant]}
  ${({ $fullWidth }) => $fullWidth && css`width: 100%;`}

  &:hover {
    text-decoration: none;
  }
`
