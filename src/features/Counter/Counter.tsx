import { useState } from 'react'
import { CounterSettings } from '@/features/Counter/CounterSettings/CounterSettings'
import { CounterDisplay } from '@/features/Counter/CounterDisplay/CounterDisplay'

const isCorrectValues = ({ startValue, maxValue }: { startValue: number; maxValue: number }) => {
  return startValue >= 0 && maxValue >= 0 && startValue < maxValue
}

export type errorMessages = 'Incorrect value!' | null

export const Counter = () => {
  const [startValue, setStartValue] = useState(0)
  const [maxValue, setMaxValue] = useState(5)
  const [error, setError] = useState<errorMessages>(null)

  const onChangeStartValue = (value: number) => {
    setStartValue(value)

    if (isCorrectValues({ startValue: value, maxValue })) {
      setError(null)
    } else setError('Incorrect value!')
  }
  const onChangeMaxValue = (value: number) => {
    setMaxValue(value)

    if (isCorrectValues({ startValue, maxValue: value })) {
      setError(null)
    } else {
      setError('Incorrect value!')
    }
  }

  return (
    <>
      <CounterSettings
        startValue={startValue}
        maxValue={maxValue}
        onChangeStartValue={onChangeStartValue}
        onChangeMaxValue={onChangeMaxValue}
        error={error}
      />
      <CounterDisplay />
    </>
  )
}
