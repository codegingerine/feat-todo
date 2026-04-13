import { useState } from "react";
import { Button } from "../Button/Button";
import { Input } from "../Input/Input";
import styles from "./Form.module.scss";

export function Form({ onFormSubmit }) {
  const [inputValue, setInputValue] = useState("");

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        e.preventDefault();
        onFormSubmit(inputValue);
      }}
    >
      <Input value={inputValue} setValue={setInputValue} autoFocus />
      <Button disabled={inputValue.trim() === ""}>Dodaj</Button>
    </form>
  );
}
