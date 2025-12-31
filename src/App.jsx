import { useState, useEffect } from "react";

const API_URL = "/vite-api/api/fe/wordle-words"

export default function WordlePage() {

  const [solution, setSolution] = useState("");
  const [currentGuess, setCurrentGuess] = useState("")
  const [tries, setTries] = useState(Array(6).fill(null))
  const [isGameOver, setIsGameOver] = useState(false)

  useEffect(() => {
    const handleType = (e) => {
      if (isGameOver) return

      if (e.key === "Enter") {

        if (currentGuess.length !== 5) return;

        const isCorrect = solution.toLowerCase() === currentGuess
        if (isCorrect) {
          console.log("You won!")
          setIsGameOver(true)
          return
        }

        // enter the try to "tries" array
        setTries((prev) => {
          const index = prev.findIndex(val => val === null)
          if (index === -1) return prev
          const next = [...prev]
          next[index] = currentGuess
          return next
        })
        // reset current guess
        setCurrentGuess("")

      }

      if (e.key === "Backspace") {
        setCurrentGuess(currentGuess.slice(0, -1))
        return
      }

      if (currentGuess.length >= 5) return;

      // accept only letters
      const regex = /^[a-z]*$/
      if (regex.test(e.key)) {
        setCurrentGuess((prev) => {
          return prev + e.key
        })
      }


    }

    window.addEventListener("keydown", handleType)

    return () => window.removeEventListener("keydown", handleType)
  }, [currentGuess, isGameOver, solution, tries])


  useEffect(() => {

    console.log("fetch effect")
    const fetchResult = async () => {

      setSolution("SHRUB")
      /*
      const response = await fetch(API_URL)
      const words = await response.json()
      const randomWord = words[Math.floor(Math.random() * words.length)]
      setSolution(randomWord)
      */

    }


    fetchResult()

  }, [])

  return (
    <div className="game">
      <h1>Wordle</h1>
      <div className="board">
        {
          tries.map((guess, i) => {
            const isCurrentGuess = i === tries.findIndex(val => val === null)
            return <Line
              guess={isCurrentGuess ? currentGuess : guess ?? ""}
              index={i}
              isDone={!isCurrentGuess && guess != null}
              solution={solution}
            >
            </Line>
          })
        }
        <div className="current-guess">Current Guess: {currentGuess}</div>
        <div className="solution">Solution: {solution}</div>
      </div>
    </div>
  );
}

function Line({ guess, index, isDone, solution }) {
  const line = [...guess, ...Array(5).fill(null)].slice(0, 5);
  return (
    <div className="line" index={index}>
      {
        line.map((char, index) => {
          let className = "cell "
          if (isDone) {
            if ((solution.toLowerCase()).includes(line[index])) {

              if (line[index] === (solution[index].toLowerCase())) {
                className += "correct"
              } else {
                className += "close"
              }
            } else {
              className += "incorrect"
            }
          }
          return <div className={className} key={index}>{char}</div>
        })
      }
    </div>
  );
}