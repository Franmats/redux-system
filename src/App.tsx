
import './App.css'
import { AuthUI } from './redux/auth/authui'
import { BrowserRouter,Routes,Route } from 'react-router-dom'






function App() {


  return (
    <BrowserRouter>

      <Routes>

        <Route path='/' element={<AuthUI/>}/>
      </Routes>

    </BrowserRouter>
  )


}


export default App


