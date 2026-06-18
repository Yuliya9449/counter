import { useState } from 'react';
import { CounterSettings } from '@/features/Counter/CounterSettings/CounterSettings';
import { CounterDisplay } from '@/features/Counter/CounterDisplay/CounterDisplay';

const isCorrectValues = ({ startValue, maxValue }: { startValue: number, maxValue: number }) => {
  return (startValue >= 0 && maxValue >= 0 && startValue <= maxValue)
}

export const Counter = () => {
  const [startValue, setStartValue] = useState(0)
  const [maxValue, setMaxValue] = useState(5)

  const onChangeStartValue = (value: number) => {
    if (!isCorrectValues({ startValue: value, maxValue })) return
    setStartValue(value)
  }
  const onChangeMaxValue = (value: number) => {
    if (!isCorrectValues({ startValue, maxValue: value })) return

    setMaxValue(value)
  }

  return <>
    <CounterSettings startValue={startValue}
                     maxValue={maxValue}
                     onChangeStartValue={onChangeStartValue}
                     onChangeMaxValue={onChangeMaxValue} />
    <CounterDisplay />
  </>
}
