import styles from './SettingsInput.module.css'

type Props = {
  label: string
  value: number
  onChange: (value: number) => void
  name: string
  error: boolean
}

export const SettingsInput = ({ label, value, name, onChange, error }: Props) => {
  return (
    <label className={styles.inputsContainer}>
      <span className={styles.text}>{label}: </span>
      <input
        className={`${styles.input} ${error ? styles.error : ''}`}
        type="number"
        value={value}
        name={name}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  )
}
