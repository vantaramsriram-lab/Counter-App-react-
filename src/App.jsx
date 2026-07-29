import React, { useState, useEffect, use } from 'react'
import Navbar from './components/Navbar'
import Counter from './components/Counter'
import "./App.css"

const App = () => {
  const savedCounters = localStorage.getItem("counter")
  const [counterCount, setCounterCount] = useState(0)
  const [counters, setCounters] = useState(() => {
    return savedCounters
      ? JSON.parse(savedCounters)
      : []
  }
  )
  useEffect(() => {
    localStorage.setItem("counters", JSON.stringify(counters))
  }, [counters])
  function handleIncrement(id) {
    const updatedCounters = counters.map((counter) => counter.id == id ? { ...counter, value: counter.value + 1 } : counter)
    setCounters(updatedCounters)
  }
  function handleDecrement(id) {

    const updatedCounters = counters.map(
      (counter) => counter.id == id ? { ...counter, value: counter.value - 1 } : counter)
    setCounters(updatedCounters)
  }

  function handleDelete(id) {
    const updatedCounters = counters.filter(
      (counter) => counter.id !== id
    );
    setCounters(updatedCounters);
  }

  function handleReset() {
    const updatedCounters = counters.map(
      (counter) => {
        return {
          ...counter, value: 0,
        }
      }
    )
    setCounters(updatedCounters)
  }
  function addCounter() {
    setCounterCount(counterCount + 1)
    setCounters(
      [
        ...counters,
        {
          id: counterCount + 1,
          value: 0
        }
      ]
    )
  }
  return (
    <>
      <div className="app">
        <Navbar totalCounters={counters.filter(counter => counter.value > 0).length} />

        <div className="controls">
          <button className="reset-btn" onClick={handleReset}>
            Reset
          </button>

          <button
            className="refresh-btn"
            onClick={() => window.location.reload()}
          >
            Refresh
          </button>
          <button className="add-btn" onClick={addCounter}>
            Add
          </button>
        </div>

        <div className="counter-container">
          {counters.map((counter) => (
            <Counter
              key={counter.id}
              counter={counter}
              onIncrement={handleIncrement}
              onDecrement={handleDecrement}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </>
  )
}

export default App

