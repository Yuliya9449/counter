import type { ButtonHTMLAttributes, PropsWithChildren } from 'react'
import styles from './Button.module.css'

type Props = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement>>

export const Button = ({ children, className = '', ...rest }: Props) => {
  return (
    <button className={`${styles.button} ${className}`} {...rest}>
      {children}
    </button>
  )
}
