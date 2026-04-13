import { useState } from "react";
import styles from "./App.module.scss";
import { Form } from "./components/Form/Form";
import { TodoItem } from "./components/TodoItem/TodoItem";
import getTaskCountLabel from "./utils/getTaskCountLabel";
import { INITIAL_TODOS as todos, HEADER_TITLE } from "./utils/config-todo";

function App() {
  const [isFormShown, setIsFormShown] = useState(false);
  const [todosList, setTodosList] = useState(todos);

  const addItem = (newTodoName) => {
    setTodosList((prevTodos) => [
      ...prevTodos,
      {
        name: newTodoName,
        done: false,
        id: (prevTodos.at(-1)?.id ?? -1) + 1,
      },
    ]);
    setIsFormShown(false);
  };

  const deleteItem = (id) => {
    setTodosList((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const updateItem = (id, changes) => {
    setTodosList((prevTodos) =>
      prevTodos.map((todo) =>
        todo.id === id ? { ...todo, ...changes } : todo,
      ),
    );
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div>
          <h1>{HEADER_TITLE}</h1>
          <h2>{getTaskCountLabel(todosList.length)}</h2>
        </div>

        {!isFormShown && (
          <button
            onClick={() => setIsFormShown(true)}
            className={styles.button}
          >
            +
          </button>
        )}
      </header>

      {isFormShown && (
        <Form
          onFormSubmit={(newTodoName) => {
            addItem(newTodoName);
          }}
        />
      )}

      <ul>
        {todosList.length > 0 &&
          todosList.map(({ name, done, id }) => (
            <TodoItem
              key={id}
              name={name}
              done={done}
              onDeleteButtonClick={() => {
                deleteItem(id);
              }}
              onDoneButtonClick={() => {
                updateItem(id, { done: true });
              }}
              onNameChange={(newName) => updateItem(id, { name: newName })}
            />
          ))}
      </ul>
    </div>
  );
}

export default App;
