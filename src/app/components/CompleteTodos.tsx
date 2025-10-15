interface CompleteTodosProps {
  todos: string[];
  onClickBack: (index: number) => void;
}

export const CompleteTodos = ({ todos, onClickBack }: CompleteTodosProps) => {
  return (
    <div className="complete-area">
      <p className="title">完了したTODO</p>
      <ul>
        {todos.map((todo, index) => {
          return (
            <div key={todo} className="list-row">
              <li>{todo}</li>
              <button onClick={() => onClickBack(index)}>戻す</button>
            </div>
          );
        })}
      </ul>
    </div>
  );
};
