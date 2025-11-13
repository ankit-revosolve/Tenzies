import { useEffect, useState } from "react"
import Dice from "../Dice/Dice"
import "./Main.css"

function Main() {
  const [isWon, setIsWon] = useState(false)
  const [diceState, setDiceState] = useState(() => generateNewDice())
  const [count,setCount] = useState(0)

  // 🔹 Generate initial dice set
  function generateNewDice() {
    return Array.from({ length: 10 }, (_, i) => ({
      id: i + 1,
      isFreezed: false,
      number: Math.ceil(Math.random() * 6),
    }))
  }

  // 🔹 Roll dice that aren’t frozen
  function rollDice() {
    setCount(prev => prev+1)
    if (isWon) {
      // If game won, reset to a new one
      setIsWon(false)
      setDiceState(generateNewDice())
    } else {
      // Otherwise roll unfrozen dice
      setDiceState(prev =>
        prev.map(die =>
          die.isFreezed
            ? die
            : { ...die, number: Math.ceil(Math.random() * 6) }
        )
      )
    }
  }

  // 🔹 Handle clicking a die
  function handleClick(id, value) {
    setDiceState(prev => {
      const frozenDie = prev.find(die => die.isFreezed)

      // No frozen die → allow freezing any
      if (!frozenDie) {
        return prev.map(die =>
          die.id === id ? { ...die, isFreezed: !die.isFreezed } : die
        )
      }

      // Otherwise only freeze if value matches
      if (frozenDie.number === value) {
        return prev.map(die =>
          die.id === id ? { ...die, isFreezed: !die.isFreezed } : die
        )
      }

      return prev
    })
  }

  // 🔹 Detect win condition
  useEffect(() => {
    const allFrozen = diceState.every(die => die.isFreezed)
    const firstNum = diceState[0].number
    const allSameNum = diceState.every(die => die.number === firstNum)

    if (allFrozen && allSameNum) {
      setIsWon(true)
    }
  }, [diceState])

  return (
    <main className="main">
      <div className="info">
        {isWon && <h1 className="won">🎉 Player Won!!! 🎉</h1>}
        <h2 className="title">Tenzies</h2>
        <h3 className="rule">
          Roll until all dice are the same. Click each die to freeze it at its
          current value between rolls.
        </h3>
      </div>

      <h2>roll count: {count}</h2>

      <section className="play__area">
        {diceState.map(die => (
          <Dice
            key={die.id}
            id={die.id}
            number={die.number}
            isFreezed={die.isFreezed}
            handleClick={handleClick}
          />
        ))}
      </section>

      <button onClick={rollDice} className="roll__btn">
        {isWon ? "Play Again" : "Roll"}
      </button>
    </main>
  )
}

export default Main
