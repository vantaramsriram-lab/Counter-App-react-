const Counter = ({ counter, onIncrement, onDecrement, onDelete }) => {
  return (
    <div className="counter-card">
      <h3>Counter {counter.id}</h3>

      <span className="counter-value">{counter.value}</span>

      <div className="button-group">
        <button
          className="increment-btn"
          onClick={() => onIncrement(counter.id)}
        >
          +
        </button>

        <button
          className="decrement-btn"
          onClick={() => onDecrement(counter.id)}
        >
          -
        </button>

        <button
          className="delete-btn"
          onClick={() => onDelete(counter.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default Counter;