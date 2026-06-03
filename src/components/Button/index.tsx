import React from 'react'
import {
  StyledButton,
  StyledButtonLink,
  ButtonText,
  ButtonArrow,
  ButtonVariant,
  ButtonSize,
} from './styles'

export interface ButtonProps {
  variant?: ButtonVariant
  size?: ButtonSize
  href?: string
  fullWidth?: boolean
  onClick?: () => void
  className?: string
  children: React.ReactNode
}

const arrowPattern = /\s*→\s*$/

function renderContent(children: React.ReactNode) {
  if (typeof children === 'string' && arrowPattern.test(children)) {
    const text = children.replace(arrowPattern, '').trim()

    return (
      <>
        <ButtonText>{text}</ButtonText>
        <ButtonArrow aria-hidden="true">→</ButtonArrow>
      </>
    )
  }

  return children
}

const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  href,
  fullWidth,
  onClick,
  className,
  children,
}) => {
  const content = renderContent(children)

  if (href) {
    return (
      <StyledButtonLink
        href={href}
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        className={className}
      >
        {content}
      </StyledButtonLink>
    )
  }

  return (
    <StyledButton
      onClick={onClick}
      $variant={variant}
      $size={size}
      $fullWidth={fullWidth}
      className={className}
    >
      {content}
    </StyledButton>
  )
}

export default Button
