import { useState } from "react"

interface Letter {
  char: string | undefined,
  style: string,
  index: number
}
export default function TextBox() {
  const startText = "bob the fox jumped over the wall"
  const [refText, setReftext] = useState(startText)
  const [text, setText] = useState<Letter[]>([])
  const [status, setStatus] = useState("")


  const handleInput = (inp: string) => {
    const inpLen = inp.length
    // A. check if the letter matches the letter in the start text
    inp[inpLen] === startText[inpLen] ? setStatus("text-green-500") : setStatus("text-red-500")
    // B. add the new letter to the "text" list
    // handle a backspace
    if (inpLen < text.length) {
      setText(prevList => prevList.filter((_, index) => index !== inpLen))
    } else {
      const newLetter: Letter = {
        char: inp[inpLen],
        style: status,
        index: inpLen,
      }
      setText([...text, newLetter])
    }
    // the text is what the user already wrote
    // C. remove the letter from the ref text
    // the refText is what the user has left to write
    setReftext(startText.slice(inpLen))
  }


  return (
    <div className="w-52">
      <h3 className="font-bold">Check your typing speed</h3>

      <span>
        {`Ref Text: ${refText}`}
      </span>

      <input id="_user-text"
        className={`text-black`}
        onChange={(e) => {
          handleInput(e.target.value)
        }}
      >
      </input>

      <div className="border-2 border-black min-h-9.5 mt-1.5" id="_user-text">

      </div>
    </div >
  )
}
