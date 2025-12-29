import { useEffect, useState, } from "react"

interface Letter {
  char: string | undefined,
  style: boolean
  index: number
}
export default function TextBox() {
  const startText = "bob the fox jumped over the wall"
  const [refText, setReftext] = useState(startText)
  const [text, setText] = useState<Letter[]>([])

  const handleInput = (inp: string) => {
    const textLen = text.length
    // handle a backspace
    if (inp === "Backspace") {
      // setText(prevList => prevList.filter((_, index) => index !== textLen -1))
      console.log("backspace")
      return 0
    } else if (!/^[a-zA-Z ]$/.test(inp)) {
      return 0
    }
    // A. check if the letter matches the letter in the start text
    const corr = inp === startText[textLen - 1]
    // B. add the new letter to the "text" list
    const newLetter: Letter = {
      char: inp,
      style: corr,
      index: textLen,
    }
    setText([...text, newLetter])
    // the text is what the user already wrote
    // C. remove the letter from the ref text
    // the refText is what the user has left to write
    setReftext(startText.slice(textLen))
  }

  // useEffect(() => {
  document.addEventListener("keydown", (e) => {
    handleInput(e.key)

  })
  // }, [])
  return (
    <div className="w-52">
      <h3 className="font-bold">Check your typing speed</h3>

      <span>
        {`Ref Text: ${refText}`}
      </span>

      {/* <input id="_user-text" */}
      {/*   className={`text-black border-2 border-black`} */}
      {/*   onChange={(e) => { */}
      {/*     handleInput(e.target.value) */}
      {/*   }} */}
      {/* > */}
      {/* </input> */}

      <div className="border-2 border-black min-h-9.5 mt-1.5" id="_user-text">
        {
          text.map((letter: Letter, index) => {
            return <span className={letter.style ? "text-green-500" : "text-red-500"
            } key={index}>{letter.char}</span>
          })
        }
      </div>
    </div >
  )
}
