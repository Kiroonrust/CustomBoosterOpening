import { FC } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FastForward } from 'lucide-react'

import { Card } from '@/components'
import { CustomCard } from '@/data/cards'

import * as S from './CardRevealStack.styles'

interface CardRevealStackProps {
  cards: CustomCard[]
  isTopCardFlipped: boolean
  revealedIndex: number
  onAdvanceCard: () => void
  onFlipCard: () => void
  onSkipReveal: () => void
}

const CardRevealStack: FC<CardRevealStackProps> = ({
  cards,
  isTopCardFlipped,
  revealedIndex,
  onAdvanceCard,
  onFlipCard,
  onSkipReveal,
}) => {
  const currentCard = cards[revealedIndex]
  const queuedCards = cards.slice(revealedIndex + 1, revealedIndex + 5)

  if (!currentCard) return null

  const handleCardClick = () => {
    if (isTopCardFlipped) {
      onAdvanceCard()
      return
    }

    onFlipCard()
  }

  return (
    <S.RevealContainer>
      <S.ActiveCardDetails $isVisible={isTopCardFlipped}>
        <S.CardName>{currentCard.name}</S.CardName>
      </S.ActiveCardDetails>
      <S.RevealStage>
        <S.StackShell>
          {queuedCards
            .slice()
            .reverse()
            .map((card, index) => (
              <S.StackBackCard
                $offset={queuedCards.length - index}
                key={card.id}
              />
            ))}
          <AnimatePresence initial={false}>
            <motion.div
              animate={{
                opacity: 1,
                rotate: 0,
                scale: isTopCardFlipped ? 1.15 : 1,
                y: 0,
              }}
              exit={{ opacity: 0, rotate: 6, scale: 0.94, y: -70 }}
              initial={{ opacity: 1, rotate: -2, scale: 0.98, y: 14 }}
              key={currentCard.id}
              style={{ position: 'absolute', inset: 0, zIndex: 5 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <S.TopCardLayer>
                <Card
                  card={currentCard}
                  isCardFlipped={isTopCardFlipped}
                  onClick={handleCardClick}
                />
              </S.TopCardLayer>
            </motion.div>
          </AnimatePresence>
        </S.StackShell>
      </S.RevealStage>
      <S.BottomRow>
        <S.CounterRow>
          <S.CounterPill>
            <S.CounterLabel>Card</S.CounterLabel>
            <S.CounterValue>
              {Math.min(revealedIndex + 1, cards.length)}
              <S.CounterDivider />
              {cards.length}
            </S.CounterValue>
          </S.CounterPill>
          <S.SkipButton
            aria-label="Skip to pack summary"
            onClick={onSkipReveal}
            title="Skip to summary"
          >
            <FastForward strokeWidth={2.1} />
          </S.SkipButton>
        </S.CounterRow>
        <S.StatusText>
          {isTopCardFlipped
            ? 'Tap the card to continue'
            : 'Tap the card to flip it'}
        </S.StatusText>
      </S.BottomRow>
    </S.RevealContainer>
  )
}

export default CardRevealStack
