import { SettingsInput } from '@/common/SettingsInput/SettingsInput'
import type { errorMessages } from '@/features/Counter/Counter'
import { Button } from '@/common/Button/Button'

type Props = {
  startValue: number
  maxValue: number
  onChangeStartValue: (value: number) => void
  onChangeMaxValue: (value: number) => void
  error: errorMessages
}

export const CounterSettings = ({ startValue, maxValue, onChangeStartValue, onChangeMaxValue, error }: Props) => {
  const setButtonClickHandler = () => {}

  return (
    <div>
      <SettingsInput
        value={startValue}
        label={'start value'}
        name={'startValue'}
        onChange={onChangeStartValue}
        error={error}
      />
      <SettingsInput value={maxValue} label={'max value'} name={'maxValue'} onChange={onChangeMaxValue} error={error} />
      <div>
        <Button onClick={setButtonClickHandler} disabled={!!error}>
          Set
        </Button>
      </div>
    </div>
  )
}
