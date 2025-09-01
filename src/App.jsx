import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Home from "./Home"
import About from "./About"

function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path = '/' element = {<Home />}/>
        <Route path = '/about' element = {<About />}/>
        <Route path = '/contact' element = {<h1>This is contact page</h1>}/>
      </Routes>
    
  </BrowserRouter>


  )
}

export default App
