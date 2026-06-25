import { useState } from 'react'
import { CounterSettings } from '@/features/Counter/CounterSettings/CounterSettings'
import { CounterDisplay } from '@/features/Counter/CounterDisplay/CounterDisplay'
import styles from './Counter.module.css'

export type CounterMode = (typeof COUNTER_MODES)[keyof typeof COUNTER_MODES]
export type CounterData = { startValue: number; maxValue: number }

// eslint-disable-next-line react-refresh/only-export-components
export const COUNTER_MODES = {
  ERROR: 'Error',
  INFO: 'Info',
  COUNTER: 'Counter',
} as const

const isCorrectValues = ({ startValue, maxValue }: { startValue: number; maxValue: number }) => {
  return startValue >= 0 && maxValue >= 0 && startValue < maxValue
}

const isStoredDataCorrect = (data: unknown): data is CounterData => {
  return (
    typeof data === 'object' &&
    data !== null &&
    'startValue' in data &&
    'maxValue' in data &&
    typeof data.startValue === 'number' &&
    typeof data.maxValue === 'number'
  )
}

const getInitialData = (): CounterData => {
  const defaultData: CounterData = { startValue: 0, maxValue: 10 }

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
  }

  const changeMaxValue = (value: number) => {
    setSettings((prev) => {
      const newSettings = { ...prev, maxValue: value }
      validateAndSetMode({ start: prev.startValue, max: value })
      return newSettings
    })
  }

  const changeModeToCounter = () => {
    if (isCorrectValues(settings)) {
      setMode(COUNTER_MODES.COUNTER)

      localStorage.setItem('counter', JSON.stringify(settings))
    }
  }

  return (
    <main className={styles.counter}>
      <CounterSettings
        startValue={settings.startValue}
        maxValue={settings.maxValue}
        onChangeStartValue={changeStartValue}
        onChangeMaxValue={changeMaxValue}
        onChangeModeToCounter={changeModeToCounter}
        mode={mode}
      />
      <CounterDisplay key={`${settings.startValue}-${settings.maxValue}-${mode}`} mode={mode} settings={settings} />
    </main>
  )
}
