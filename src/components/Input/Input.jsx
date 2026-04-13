import styles from "./Input.module.scss";

export function Input({ value, setValue, ...rest }) {
  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      className={styles.input}
      {...rest}
    />
  );
}
