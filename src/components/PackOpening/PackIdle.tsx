import { FC } from 'react'

import * as S from './PackIdle.styles'
import PackVisual from './PackVisual'

const PackIdle: FC = () => (
  <S.IdleContainer>
    <S.PackWrapper>
      <PackVisual />
    </S.PackWrapper>
    <S.SwipeHint>Swipe the top of the pack</S.SwipeHint>
  </S.IdleContainer>
)

export default PackIdle
