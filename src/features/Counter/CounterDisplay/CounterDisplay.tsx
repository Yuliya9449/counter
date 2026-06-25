import styles from './CounterDisplay.module.css'
import commonStyles from '@/common/styles/styles.module.css'
import { Button } from '@/common/components/Button/Button'
import { COUNTER_MODES, type CounterData, type CounterMode, errorText, infoText } from '@/features/Counter/Counter'
import { useState } from 'react'

type Props = {
  settings: CounterData
  mode: CounterMode
}

export const CounterDisplay = ({ settings, mode }: Props) => {
  const [currentValue, setCurrentValue] = useState<number | null>(
    mode === COUNTER_MODES.COUNTER ? settings.startValue : null,
  )

  const getDisplayContent = () => {
    if (mode === COUNTER_MODES.ERROR) return errorText
    if (mode === COUNTER_MODES.INFO) return infoText
    return currentValue
  }

  const incrementHandler = () => {
    if (currentValue === null) return
    if (currentValue < settings.maxValue) {
      setCurrentValue(currentValue + 1)
    }
  }

  const resetHandler = () => {
    setCurrentValue(settings.startValue)
  }

  const isCounterMode = mode === COUNTER_MODES.COUNTER
  const isErrorMode = mode === COUNTER_MODES.ERROR
  const isMaxValue = currentValue === settings.maxValue

  return (
    <section className={commonStyles.container}>
      <div className={styles.display}>
        <span
          className={`${styles.displayText} ${isMaxValue ? styles.maxValue : ''} ${isErrorMode ? styles.error : ''}`}
        >
          {getDisplayContent()}
        </span>
      </div>
      <div className={commonStyles.buttonsWrapper}>
        <Button onClick={incrementHandler} disabled={!isCounterMode || isMaxValue}>
          inc
        </Button>
        <Button onClick={resetHandler} disabled={!isCounterMode}>
          reset
        </Button>
      </div>
    </section>
  )
}
