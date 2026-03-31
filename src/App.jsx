import './App.css'
import Login from './Components/Login'
import Home from './Components/Home'
import {BrowserRouter as Router , Routes , Route , Link} from 'react-router-dom'


function App() {
  

  return (
    <>
    <Router>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/home' element={<Home/>} />
      </Routes>
    </Router>
    </>
  )
}

export default App
