import { SettingsInput } from '@/common/SettingsInput/SettingsInput';

type Props = {
  startValue: number
  maxValue: number
  onChangeStartValue: (value: number) => void
  onChangeMaxValue: (value: number) => void
}

export const CounterSettings = ({ startValue, maxValue, onChangeStartValue, onChangeMaxValue }: Props) => {
  return <div>
    <SettingsInput value={startValue} label={'start value'} name={'startValue'} onChange={onChangeStartValue} />
    <SettingsInput value={maxValue} label={'max value'} name={'maxValue'} onChange={onChangeMaxValue} />
  </div>
}
