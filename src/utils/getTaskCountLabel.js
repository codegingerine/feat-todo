export default function getTaskCountLabel(numberofTasks) {
  switch (true) {
    case numberofTasks > 4:
      return `${numberofTasks} zadań`;
    case numberofTasks > 1:
      return `${numberofTasks} zadania`;
    case numberofTasks === 1:
      return "1 zadanie";
    default:
      return "Brak zadań";
  }
}
