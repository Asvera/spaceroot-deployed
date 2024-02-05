// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import BAbout from './components/BAbout'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from "./components/Navbar"
import Por from './components/Por'
import Stats from './components/Stats'



// import { BrowserRouter , Routes , Route } from 'react-router-dom'

function App() {

  return (
    <>
      {/* <Navbar /> */}
      <Hero />
      <BAbout />
      <Stats />
      <Por />
      
      {/* <Footer /> */}
      
      {/* <div className="main">
        <h1 className='text-3xl font-bold underline text-Primary'>hello</h1>
        <h1 className='text-3xl font-bold underline text-Secondary'>hello</h1>
        <h1 className='text-3xl font-bold underline text-button'>hello</h1>
        <h1 className='text-3xl font-bold underline text-dimWhite bg-black'>hello</h1>
        <h1 className='text-3xl font-bold underline text-buttonColor'>hello</h1>
        <h1 className='text-3xl font-bold underline text-socailButton'>hello</h1>
      </div> */}
    </>
  )
}

export default App
