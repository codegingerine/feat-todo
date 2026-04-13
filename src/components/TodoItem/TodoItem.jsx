import { useState } from "react";
import { Button } from "../Button/Button";
import styles from "./TodoItem.module.scss";
import { Input } from "../Input/Input";

export function TodoItem({
  name,
  done,
  onDeleteButtonClick,
  onDoneButtonClick,
  onNameChange,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(name);

  const handleNameClick = () => {
    if (!done) {
      setIsEditing(true);
    }
  };

  const handleNameKeyDown = (e) => {
    if (!done && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      setIsEditing(true);
    }
  };

  const handleInputBlur = () => {
    setIsEditing(false);
    if (editValue.trim() && editValue !== name) {
      onNameChange?.(editValue.trim());
    } else {
      setEditValue(name);
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleInputBlur();
    } else if (e.key === "Escape") {
      setIsEditing(false);
      setEditValue(name);
    }
  };

  return (
    <li className={styles.item}>
      {isEditing ? (
        <Input
          value={editValue}
          setValue={setEditValue}
          autoFocus
          onBlur={handleInputBlur}
          onKeyDown={handleInputKeyDown}
        />
      ) : (
        <span
          className={`${styles.name} ${done ? styles.done : ""}`}
          onClick={handleNameClick}
          onKeyDown={handleNameKeyDown}
          tabIndex={!done ? 0 : -1}
          role="button"
          aria-label="Edytuj nazwę zadania"
          style={{ cursor: !done ? "pointer" : "default" }}
        >
          {name}
        </span>
      )}
      {!done && <Button onClick={onDoneButtonClick}>Zrobione</Button>}
      <Button onClick={onDeleteButtonClick}>Usuń</Button>
    </li>
  );
}
