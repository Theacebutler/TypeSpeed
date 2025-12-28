import { useState } from "react"


export default function TextBox() {
  const startText = "default text for start"
  const [buff, setBuff] = useState("")
  const [refText, setReftext] = useState(startText)
  const [text, setText] = useState("")

  const textBox = document.getElementById("_user-text")

  const handelInput = (inp: string) => {
    // the text is what the user already wrote
    const left = refText.slice(1)
    setReftext(left)
    setText(inp)
  }


  return (
    <div className="">
      <h3 className="font-bold">Check your typing speed</h3>

      <span>
        {/* // the refText is what the user has left to write */}
        {`Ref Text: ${refText}`}
      </span>
      <br />
      <input id="_user-text"
        className="text-black-500/75 border-black border-2"
        onChange={(e) => {
          handelInput(e.target.value)
        }}
      >
      </input>
      <br />
      <span>
        {`User input: ${text}`}
      </span>


    </div >
  )
}
