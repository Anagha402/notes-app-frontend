

import './App.css'
import Home from './Pages/Home'
import { Routes,Route } from 'react-router-dom'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Dashboard from './Pages/Dashboard'

function App() {


  return (
    <>
      <Routes>
        <Route path={'/'} element={<Home/>}/>
        <Route path={'/login'} element={<Login/>}/>
        <Route path={'/register'} element={<Register/>}/>
        <Route path={'/dashboard'} element={<Dashboard/>}/>
        
      </Routes>
    </>
  )
}

export default App
