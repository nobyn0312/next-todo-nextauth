interface InputTodoProps {
  todoText: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onClick: () => void;
}

export const InputTodo = ({ todoText, onChange, onClick }: InputTodoProps) => {
  return (
    <div className="input-area">
      <input
        placeholder="TODOを入力"
        value={todoText}
        onChange={onChange}
        className="input-todo"
      />
      <button onClick={onClick} className="add-button">
        追加
      </button>
    </div>
  );
};
