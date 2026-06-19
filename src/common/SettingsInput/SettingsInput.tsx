import styles from './settingsInput.module.css'
import type { errorMessages } from '@/features/Counter/Counter'

type Props = {
  label: string
  value: number
  onChange: (value: number) => void
  name: string
  error: errorMessages
}

export const SettingsInput = ({ label, value, name, onChange, error }: Props) => {
  return (
    <label className={styles.container}>
      <span className={styles.text}>{label}: </span>
      <input
        className={`${styles.input} ${error ? styles.error : ''}`}
        // className={styles.input}
        type="number"
        value={value}
        name={name}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}
