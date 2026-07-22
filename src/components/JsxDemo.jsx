import React from 'react'

export default function JsxDemo() {
  const name = "Charles Jerome Langaman"

  return (
    <>
      {/* This heading displays the user's name in uppercase using a JS expression */}
      <h2 className="demo-heading">{name.toUpperCase()}</h2>

      <label htmlFor="demo-input">Label paired with input (uses htmlFor):</label>
      <input id="demo-input" type="text" placeholder="Type here..." />

      <p className="demo-note">This paragraph uses className (not class).</p>

      {/* A self-closing tag is used above (the input). Use a break as another self-closing example. */}
      <br />

      <p>JSX demo complete.</p>
    </>
  )
}
