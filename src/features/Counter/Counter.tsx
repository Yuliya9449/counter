import { useState } from 'react'
import { CounterSettings } from '@/features/Counter/CounterSettings/CounterSettings'
import { CounterDisplay } from '@/features/Counter/CounterDisplay/CounterDisplay'

const isCorrectValues = ({ startValue, maxValue }: { startValue: number; maxValue: number }) => {
  return startValue >= 0 && maxValue >= 0 && startValue < maxValue
}

// eslint-disable-next-line react-refresh/only-export-components
export const COUNTER_MODES = {
  ERROR: 'Error',
  INFO: 'Info',
  COUNTER: 'Counter',
} as const

export type CounterMode = (typeof COUNTER_MODES)[keyof typeof COUNTER_MODES]

export const errorText = 'incorrect value'
export const infoText = 'enter values and press "set"'

export const Counter = () => {
  const [startValue, setStartValue] = useState(0)
  const [maxValue, setMaxValue] = useState(5)
  const [currentValue, setCurrentValue] = useState(startValue)
  const [mode, setMode] = useState<CounterMode>(COUNTER_MODES.COUNTER)

  const validateAndSetMode = ({ start, max }: { start: number; max: number }) => {
    if (isCorrectValues({ startValue: start, maxValue: max })) {
      setMode(COUNTER_MODES.INFO)
    } else {
      setMode(COUNTER_MODES.ERROR)
    }
  }

  const changeStartValue = (value: number) => {
    setStartValue(value)
    validateAndSetMode({ start: value, max: maxValue })
  }

  const changeMaxValue = (value: number) => {
    setMaxValue(value)
    validateAndSetMode({ start: startValue, max: value })
  }

  const changeModeToCounter = () => {
    if (isCorrectValues({ startValue, maxValue })) {
      setMode(COUNTER_MODES.COUNTER)
      setCurrentValue(startValue)
    }
  }

  const increment = () => {
    if (currentValue < maxValue) {
      setCurrentValue(currentValue + 1)
    }
  }

  const reset = () => {
    setCurrentValue(startValue)
  }

  return (
    <>
      <CounterSettings
        startValue={startValue}
        maxValue={maxValue}
        onChangeStartValue={changeStartValue}
        onChangeMaxValue={changeMaxValue}
        onChangeModeToCounter={changeModeToCounter}
        mode={mode}
      />
      <CounterDisplay
        mode={mode}
        maxValue={maxValue}
        currentValue={currentValue}
        onIncrement={increment}
        onReset={reset}
      />
    </>
  )
}
