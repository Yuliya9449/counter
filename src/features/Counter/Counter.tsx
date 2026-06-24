import { useState } from 'react'
import { CounterSettings } from '@/features/Counter/CounterSettings/CounterSettings'
import { CounterDisplay } from '@/features/Counter/CounterDisplay/CounterDisplay'

export type CounterMode = (typeof COUNTER_MODES)[keyof typeof COUNTER_MODES]
export type StoredData = { startValue: number; maxValue: number }

// eslint-disable-next-line react-refresh/only-export-components
export const COUNTER_MODES = {
  ERROR: 'Error',
  INFO: 'Info',
  COUNTER: 'Counter',
} as const

const isCorrectValues = ({ startValue, maxValue }: { startValue: number; maxValue: number }) => {
  return startValue >= 0 && maxValue >= 0 && startValue < maxValue
}

const isStoredDataCorrect = (data: unknown): data is StoredData => {
  return (
    typeof data === 'object' &&
    data !== null &&
    'startValue' in data &&
    'maxValue' in data &&
    typeof (data as StoredData).startValue === 'number' &&
    typeof (data as StoredData).maxValue === 'number'
  )
}

const getInitialData = (): StoredData => {
  const defaultData: StoredData = { startValue: 0, maxValue: 10 }

  try {
    const storedData = JSON.parse(localStorage.getItem('counter') ?? 'null')
    if (isStoredDataCorrect(storedData)) {
      return storedData
    }
  } catch (error) {
    console.error('Ошибка парсинга данных счетчика из localStorage', error)
  }

  return defaultData
}

export const errorText = 'incorrect value'
export const infoText = 'enter values and press "set"'

export const Counter = () => {
  const [settings, setSettings] = useState(getInitialData)
  const [currentValue, setCurrentValue] = useState<number | null>(null)
  const [mode, setMode] = useState<CounterMode>(COUNTER_MODES.INFO)

  const validateAndSetMode = ({ start, max }: { start: number; max: number }) => {
    if (isCorrectValues({ startValue: start, maxValue: max })) {
      setMode(COUNTER_MODES.INFO)
    } else {
      setMode(COUNTER_MODES.ERROR)
    }
  }

  const changeStartValue = (value: number) => {
    setSettings((prev) => {
      const newSettings = { ...prev, startValue: value }
      validateAndSetMode({ start: value, max: prev.maxValue })
      return newSettings
    })

    if (currentValue !== null) setCurrentValue(null)
  }

  const changeMaxValue = (value: number) => {
    setSettings((prev) => {
      const newSettings = { ...prev, maxValue: value }
      validateAndSetMode({ start: prev.startValue, max: value })
      return newSettings
    })

    if (currentValue !== null) setCurrentValue(null)
  }

  const changeModeToCounter = () => {
    if (isCorrectValues(settings)) {
      setMode(COUNTER_MODES.COUNTER)
      setCurrentValue(settings.startValue)

      localStorage.setItem('counter', JSON.stringify(settings))
    }
  }

  const increment = () => {
    if (currentValue === null) return
    if (currentValue < settings.maxValue) {
      setCurrentValue(currentValue + 1)
    }
  }

  const reset = () => {
    setCurrentValue(settings.startValue)
  }

  return (
    <>
      <CounterSettings
        startValue={settings.startValue}
        maxValue={settings.maxValue}
        onChangeStartValue={changeStartValue}
        onChangeMaxValue={changeMaxValue}
        onChangeModeToCounter={changeModeToCounter}
        mode={mode}
      />
      <CounterDisplay
        mode={mode}
        maxValue={settings.maxValue}
        currentValue={currentValue}
        onIncrement={increment}
        onReset={reset}
      />
    </>
  )
}
