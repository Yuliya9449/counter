import { Button } from '@/common/Button/Button'
import { COUNTER_MODES, type CounterMode, errorText, infoText } from '@/features/Counter/Counter'

type Props = {
  maxValue: number
  currentValue: number | null
  mode: CounterMode
  onIncrement: () => void
  onReset: () => void
}

export const CounterDisplay = ({ maxValue, currentValue, mode, onIncrement, onReset }: Props) => {
  const getDisplayContent = () => {
    if (mode === COUNTER_MODES.ERROR) return errorText
    if (mode === COUNTER_MODES.INFO) return infoText
    return currentValue
  }

  const isCounterMode = mode === COUNTER_MODES.COUNTER
  const isMaxValue = currentValue === maxValue

  return (
    <>
      <div>
        <span>{getDisplayContent()}</span>
      </div>
      <div>
        <Button onClick={onIncrement} disabled={!isCounterMode || isMaxValue}>
          inc
        </Button>
        <Button onClick={onReset} disabled={!isCounterMode}>
          reset
        </Button>
      </div>
    </>
  )
}
