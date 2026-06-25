import styles from './CounterSettings.module.css'
import commonStyles from '@/common/styles/styles.module.css'
import { COUNTER_MODES, type CounterMode } from '@/features/Counter/Counter'
import { Button } from '@/common/components/Button/Button'
import { SettingsInput } from './SettingsInput/SettingsInput'

type Props = {
  startValue: number
  maxValue: number
  onChangeStartValue: (value: number) => void
  onChangeMaxValue: (value: number) => void
  onChangeModeToCounter: () => void
  mode: CounterMode
}

export const CounterSettings = ({
  startValue,
  maxValue,
  onChangeStartValue,
  onChangeMaxValue,
  onChangeModeToCounter,
  mode,
}: Props) => {
  const isError = mode === COUNTER_MODES.ERROR
  const isInfo = mode === COUNTER_MODES.INFO

  return (
    <section className={commonStyles.container}>
      <div className={styles.inputsWrapper}>
        <SettingsInput
          value={startValue}
          label={'start value'}
          name={'startValue'}
          onChange={onChangeStartValue}
          error={isError}
        />
        <SettingsInput
          value={maxValue}
          label={'max value'}
          name={'maxValue'}
          onChange={onChangeMaxValue}
          error={isError}
        />
      </div>

      <div className={commonStyles.buttonsWrapper}>
        <Button onClick={onChangeModeToCounter} disabled={!isInfo}>
          Set
        </Button>
      </div>
    </section>
  )
}
