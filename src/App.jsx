import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Greeting from './components/Greeting'
import { PrimaryButton, IconButton } from './components/Buttons'
import Footer from './components/Footer'
import JsxDemo from './components/JsxDemo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header />
      <Greeting />
      <PrimaryButton />
      <IconButton />
      <Footer />
      <JsxDemo />
    </>
  )
}

export default App
