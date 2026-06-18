import styles from './settingsInput.module.css'

type Props = {
  label: string;
  value: number;
  onChange: (value: number) => void;
  name: string;
};

export const SettingsInput = ({ label, value, name, onChange }: Props) => {
  return (
    <label className={styles.container}>
      <span className={styles.text}>{label}: </span>
      <input
        // className={`${styles.input} ${!isValid ? styles.error : ''}`}
        className={styles.input}
        type="number"
        value={value}
        name={name}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </label>
  );
};
