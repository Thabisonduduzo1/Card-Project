
import './App.css'
import MainPage from './Components/MainPage'
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import FormSection from './Components/FormSection'
import WelcomePage from './Components/WelcomePage'
const App = () => {

  return ( <div>
    <BrowserRouter>
    <Routes>
      
      <Route path='/' element={<MainPage/>}/>
      <Route path='/formSection' element={<FormSection/>}/>

      
    </Routes>
    </BrowserRouter>

  </div>
  )
}

export default App
