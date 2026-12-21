import { FC } from 'react'

import * as S from './PackIdle.styles'

const PackVisual: FC = () => (
  <S.PackFallback>
    <S.PackTopStrip />
    <S.PackBottomStrip />
    <S.PackSheen />
  </S.PackFallback>
)

export default PackVisual
