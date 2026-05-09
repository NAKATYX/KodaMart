import styles from './Button.module.css';

const VARIANTS = {
  primary: 'btn-primary',
  plum:    'btn-plum',
  ghost:   'btn-ghost',
  onPlum:  'btn-onplum',
};

const SIZES = {
  sm: 'btn-sm',
  md: 'btn-md',
  lg: 'btn-lg',
};

export default function Button({ children, variant = 'primary', size = 'md', onClick, type = 'button', disabled, style, className = '' }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={style}
      className={[styles.btn, styles[VARIANTS[variant]], styles[SIZES[size]], className].filter(Boolean).join(' ')}
    >
      {children}
    </button>
  );
}
