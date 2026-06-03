'use client'

import React from 'react'
import {
  HeroGraphLayer,
  GraphNode,
  GraphNodeInner,
  GraphNodeContent,
  LoanCard,
  LoanTitle,
  LoanMeta,
  LoanDescription,
  EntityCard,
  IconSquare,
  EntityInfo,
  EntityName,
  EntityType,
  IndividualWrap,
  IndividualDashed,
  AiBadge,
  ConnectorDot,
  GraphLineSvg,
  pillTextStyle,
  pillCenterRect,
} from './styles'
import { BankIcon, PersonIcon, BriefcaseIcon } from './icons'
import { useHeroGraphAnimation } from './useHeroGraphAnimation'

const HeroGraph: React.FC = () => {
  const layerRef = useHeroGraphAnimation()

  return (
    <HeroGraphLayer ref={layerRef} aria-hidden="true">
      <GraphNode $top="17%" $left="48px" data-graph-node="loan">
        <GraphNodeInner $anchor="top-left">
        <GraphLineSvg
          data-graph-part="loan-line"
          width="280"
          height="180"
          viewBox="0 0 280 180"
          style={{ top: 'calc(100% - 4px)', left: '50%', transform: 'translateX(-50%)' }}
        >
          <path
            data-graph-line-path
            data-graph-dashed-line
            data-graph-part="loan-line-path"
            d="M 140 0 C 138 28, 118 62, 86 98 C 54 134, 18 162, -40 180"
            stroke="#2346DD"
            strokeWidth="4"
            strokeDasharray="8 6"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
        </GraphLineSvg>

        <GraphNodeContent>
          <LoanCard data-graph-part="loan-card">
            <LoanTitle data-graph-part="loan-title" data-graph-reveal="title">
              Intercompany Loan Agreement
            </LoanTitle>
            <LoanMeta data-graph-part="loan-meta" data-graph-reveal="description">
              €2M · 2024-01
            </LoanMeta>
            <LoanDescription data-graph-part="loan-description" data-graph-reveal="description">
              EUR 2M intercompany loan from Alpha to Beta
            </LoanDescription>
          </LoanCard>
        </GraphNodeContent>
        </GraphNodeInner>
      </GraphNode>

      <GraphNode $top="14%" $right="28px" data-graph-node="bank">
        <GraphNodeInner $anchor="top-right">
        <GraphLineSvg
          data-graph-part="bank-line"
          width="280"
          height="180"
          viewBox="0 0 280 180"
          style={{ top: 'calc(100% - 4px)', left: '50%', transform: 'translateX(-50%)' }}
        >
          <path
            data-graph-line-path
            data-graph-dashed-line
            data-graph-part="bank-line-path"
            d="M 140 0 C 142 28, 162 62, 194 98 C 226 134, 262 162, 320 180"
            stroke="#35966A"
            strokeWidth="4"
            strokeDasharray="8 6"
            fill="none"
            strokeLinecap="round"
            opacity="0.75"
          />
        </GraphLineSvg>

        <GraphNodeContent>
          <EntityCard $accent="green" data-graph-part="bank-card">
            <IconSquare $accent="green" data-graph-part="bank-icon-wrap" data-graph-reveal="icon">
              <BankIcon />
            </IconSquare>
            <EntityInfo>
              <EntityName data-graph-part="bank-name" data-graph-reveal="title">
                Sterling &amp; Finch
              </EntityName>
              <EntityType $accent="green" data-graph-part="bank-type" data-graph-reveal="description">
                Bank / Financier
              </EntityType>
            </EntityInfo>
          </EntityCard>
        </GraphNodeContent>
        </GraphNodeInner>
      </GraphNode>

      <GraphNode $bottom="24%" $left="32px" data-graph-node="individual">
        <GraphNodeInner $anchor="bottom-left">
        <GraphLineSvg
          data-graph-part="individual-line"
          width="620"
          height="260"
          viewBox="0 0 620 260"
          style={{ top: 'calc(100% - 8px)', left: '50%', transform: 'translateX(-50%)' }}
        >
          <path
            data-graph-line-path
            data-graph-part="individual-line-path"
            d="M 310 0 C 280 30, 240 80, 180 120 C 120 160, 55 215, -110 262"
            stroke="var(--color-text)"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <g data-graph-pill data-graph-part="individual-pill">
            <rect
              data-graph-part="individual-pill-bg"
              {...pillCenterRect(145, 148)}
              fill="var(--color-background)"
              stroke="var(--color-background)"
              strokeWidth="6"
            />
            <rect
              {...pillCenterRect(145, 148)}
              fill="var(--color-background)"
              stroke="var(--color-border-light)"
              strokeWidth="1.5"
            />
            <text
              data-graph-part="individual-pill-text"
              x="145"
              y="148"
              textAnchor="middle"
              dominantBaseline="middle"
              style={pillTextStyle}
            >
              50%
            </text>
          </g>
        </GraphLineSvg>

        <GraphNodeContent>
          <IndividualWrap data-graph-part="individual-wrap">
            <IndividualDashed data-graph-part="individual-dashed" />
            <AiBadge data-graph-part="individual-ai-badge" data-graph-reveal="icon">
              AI
            </AiBadge>

            <EntityCard
              $accent="orange"
              data-graph-part="individual-card"
              style={{ minWidth: 210 }}
            >
              <IconSquare
                $accent="orange"
                data-graph-part="individual-icon-wrap"
                data-graph-reveal="icon"
              >
                <PersonIcon />
              </IconSquare>
              <EntityInfo>
                <EntityName data-graph-part="individual-name" data-graph-reveal="title">
                  Marianne L
                </EntityName>
                <EntityType data-graph-part="individual-type" data-graph-reveal="description">
                  Individual
                </EntityType>
              </EntityInfo>
              <ConnectorDot $color="#E09527" data-graph-part="individual-connector" />
            </EntityCard>
          </IndividualWrap>
        </GraphNodeContent>
        </GraphNodeInner>
      </GraphNode>

      <GraphNode $bottom="28%" $right="40px" data-graph-node="company">
        <GraphNodeInner $anchor="bottom-right">
        <GraphLineSvg
          data-graph-part="company-line"
          width="620"
          height="260"
          viewBox="0 0 620 260"
          style={{ bottom: 'calc(100% - 8px)', left: '50%', transform: 'translateX(-50%)' }}
        >
          <path
            data-graph-line-path
            data-graph-part="company-line-path"
            d="M 310 260 C 340 230, 380 180, 440 140 C 500 100, 565 45, 730 -2"
            stroke="var(--color-text)"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
          <g data-graph-pill data-graph-part="company-pill">
            <rect
              data-graph-part="company-pill-bg"
              {...pillCenterRect(475, 112)}
              fill="var(--color-background)"
              stroke="var(--color-background)"
              strokeWidth="6"
            />
            <rect
              {...pillCenterRect(475, 112)}
              fill="var(--color-background)"
              stroke="var(--color-border-light)"
              strokeWidth="1.5"
            />
            <text
              data-graph-part="company-pill-text"
              x="475"
              y="112"
              textAnchor="middle"
              dominantBaseline="middle"
              style={pillTextStyle}
            >
              25%
            </text>
          </g>
        </GraphLineSvg>

        <GraphNodeContent>
          <EntityCard $accent="grey" data-graph-part="company-card">
            <IconSquare $accent="grey" data-graph-part="company-icon-wrap" data-graph-reveal="icon">
              <BriefcaseIcon />
            </IconSquare>
            <EntityInfo>
              <EntityName data-graph-part="company-name" data-graph-reveal="title">
                Novara Oy Ab
              </EntityName>
              <EntityType data-graph-part="company-type" data-graph-reveal="description">
                Company · 556123-4567
              </EntityType>
            </EntityInfo>
            <ConnectorDot $edge="top" data-graph-part="company-connector" />
          </EntityCard>
        </GraphNodeContent>
        </GraphNodeInner>
      </GraphNode>
    </HeroGraphLayer>
  )
}

export default HeroGraph
