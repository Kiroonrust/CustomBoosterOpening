import { FC, useEffect } from 'react'

import { CARDS } from '@/data/cards'
import { PackOpeningPhase } from '@/hooks/usePackOpeningState'

import CardRevealStack from './CardRevealStack'
import PackCutting from './PackCutting'
import PackSummary from './PackSummary'
import PackTear from './PackTear'

interface PackOpeningProps {
  openingRun: number
  isTopCardFlipped: boolean
  phase: PackOpeningPhase
  revealedIndex: number
  onAdvanceCard: (cardsCount: number) => void
  onCutCancel: () => void
  onCutComplete: () => void
  onCutFinish: () => void
  onCutStart: () => void
  onFlipCard: () => void
  onOpenAnother: () => void
  onOpeningAnimationComplete: () => void
  onSkipReveal: (cardsCount: number) => void
}

const OPENING_PREVIEW_DURATION_MS = 700

const PackOpening: FC<PackOpeningProps> = ({
  openingRun,
  isTopCardFlipped,
  phase,
  revealedIndex,
  onAdvanceCard,
  onCutCancel,
  onCutComplete,
  onCutFinish,
  onCutStart,
  onFlipCard,
  onOpenAnother,
  onOpeningAnimationComplete,
  onSkipReveal,
}) => {
  useEffect(() => {
    if (phase !== 'opening') return

    const timeout = window.setTimeout(
      onOpeningAnimationComplete,
      OPENING_PREVIEW_DURATION_MS,
    )

    return () => window.clearTimeout(timeout)
  }, [onOpeningAnimationComplete, phase, openingRun])

  if (phase === 'opening') {
    return <PackTear />
  }

  if (phase === 'revealing') {
    return (
      <CardRevealStack
        cards={CARDS}
        isTopCardFlipped={isTopCardFlipped}
        onAdvanceCard={() => onAdvanceCard(CARDS.length)}
        onFlipCard={onFlipCard}
        revealedIndex={revealedIndex}
        onSkipReveal={() => onSkipReveal(CARDS.length)}
      />
    )
  }

  if (phase === 'summary') {
    return <PackSummary cards={CARDS} onOpenAnother={onOpenAnother} />
  }

  return (
    <PackCutting
      phase={phase}
      onCutCancel={onCutCancel}
      onCutComplete={onCutComplete}
      onCutFinish={onCutFinish}
      onCutStart={onCutStart}
    />
  )
}

export default PackOpening
