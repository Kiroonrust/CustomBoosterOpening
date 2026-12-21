import { Backdrop, Credits, PackOpening } from '@/components'
import { usePackOpeningState } from '@/hooks/usePackOpeningState'

import * as S from '@/App.styles'

const App = () => {
  const {
    phase,
    openingRun,
    revealedIndex,
    isTopCardFlipped,
    startCut,
    cancelCut,
    completeCut,
    startOpening,
    beginReveal,
    flipTopCard,
    advanceCard,
    skipReveal,
    resetOpening,
  } = usePackOpeningState()

  return (
    <S.HeaderAndContentContainer>
      <Backdrop />
      <S.ContentWrapper>
        <PackOpening
          isTopCardFlipped={isTopCardFlipped}
          openingRun={openingRun}
          phase={phase}
          revealedIndex={revealedIndex}
          onAdvanceCard={advanceCard}
          onCutCancel={cancelCut}
          onCutComplete={completeCut}
          onCutStart={startCut}
          onCutFinish={startOpening}
          onFlipCard={flipTopCard}
          onOpenAnother={resetOpening}
          onOpeningAnimationComplete={beginReveal}
          onSkipReveal={skipReveal}
        />
        <Credits />
      </S.ContentWrapper>
    </S.HeaderAndContentContainer>
  )
}

export default App
