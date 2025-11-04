import './Style.css'
import { Link } from 'react-router-dom'
import FormSection from './FormSection'

const MainPage = () => {

  return ( <div className='MainContainer'>
    <section>
    <img className='MainPageImage'  src="src/assets/images/bg-main-desktop.png" alt="No image"  />
    <div className="mainsection">
    <header>
        <Link to={"/"}><nav>Welcome</nav></Link>
        <Link to={"/formSection"}><nav>Cards</nav></Link>
        
    </header>
    <div className="main"></div>
    </div>
    </section>
    

  </div>
  )
}

export default MainPage
