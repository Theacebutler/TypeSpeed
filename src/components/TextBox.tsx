import { useState, useEffect } from "react"


interface Letter {
  char: string | null,
  isCorrectChar: boolean | null
  index: number
}

const startText = "bob the fox jumped over the wall"
let statrtStringAsList = startText.split("").map((char, index) => {
  const statrtStringAsListItem: Letter = {
    char,
    isCorrectChar: null,
    index
  }
  return statrtStringAsListItem
})


export default function TextBox() {

  const [text, setText] = useState<Letter[]>(statrtStringAsList)
  const [charCount, setCharCount] = useState<number>(0)
  const [isDone, setIsDone] = useState(false)
  const [speed, setSpeed] = useState(0)

  function getSpeed() {
    const speed = performance.measure("typing speed", "start", "end").duration
    setSpeed(speed)
    performance.clearMarks()
    performance.clearMeasures()
  }

  function handleInput(e: React.FormEvent) {
    const index = e.currentTarget.textContent.length - 1
    index === 0 && performance.mark("start")
    // this counts all the chars including backspaces and deleting letters, this might be changed
    setCharCount(charCount + 1)
    // return when the user finish's the full text
    if (index === startText.length) {
      performance.mark("end")
      setIsDone(true)
      getSpeed()
      return
    } else if (index > startText.length) return
    const char = (e.nativeEvent as InputEvent).data

    // handle backspace - as of now if the user hits a backspace it registers as a backspace and gos one back in the index,
    // but id dose not change the letter

    const letter: Letter = {
      char,
      // mark the chars as correct or not
      isCorrectChar: char === startText[index],
      index
    }

    setText(
      chars => chars.map((singelChar: Letter) => {
        return singelChar.index === index ? letter : singelChar
      })
    )
  }

  const str = text.map((obj: Letter) => {
    return (
      // mark the chars as correct or not
      // ERROR: find a better key and see why only the number 32 (the length of the start text) is throwing an error
      <span key={obj.index}
        className={obj.isCorrectChar !== null ? obj.isCorrectChar ? "text-green-500" : "text-red-500" : ""}>
        {obj.char}
      </ span>
    )
  })

  // focus on the input div on page load
  useEffect(() => {
    document.getElementById("__inputBox")?.focus()
  }, [])

  return (
    <div>
      <div>
        <p>Input: {str}</p>
      </div>
      <div>
        <p>Chars: {charCount}</p>
      </div>
      <div
        id="__inputBox"
        className=""
        contentEditable
        onInput={handleInput} />
      {
        isDone &&
        <div>
          Good Job! You typed {charCount} letters in {speed / 1000}ms
        </div>

      }
    </div >
  )
}
