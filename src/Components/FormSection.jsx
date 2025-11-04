import { useState } from 'react'
import './Style.css'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const FormSection = () => {

    const [holderName, setHolderName] = useState("")
    const [cardNumber, setCardNumber] = useState("")
    const [month, setMonth] = useState("")
    const [year, setYear] = useState("")
    const [CVC, setCVC] = useState("")
    const myButton =(e)=>{ e.preventDefault()}


    console.log(myButton)

    console.log(holderName)

  return ( <div>
  <div className='formSectionContainer'>
    <div className="cards">
        <div className="cardFront">
           <img src="src/assets/images/card-logo.svg" alt="Image" className="logo" /> 
           <br />
           <br />
           <br />
           <br />
           <div className="cardNumber">{cardNumber}</div>
           <br />
           <br />
           <div className="cardFooter">
            <div>{holderName}</div>
            <div>{month}/{year}</div>
           </div>
        </div>
        <div className="cardBAck">
            <div className='Cardinput'>{CVC}</div>
        </div>
    </div>
    <form>
        <label> Cardholder Name </label>
    <input type="text" placeholder="e.g. Jane Appleseed" value={holderName} onChange={(e)=>{
        e.preventDefault
        setHolderName(e.target.value)}} />
    <label> Card Number</label>
    <input type="interger" placeholder="e.g. 1234 5678 9123 0000" value={cardNumber} onChange={(e)=>{setCardNumber(e.target.value)}} />
    <div className="DateCvc">
        <label> Exp. Date (MM/YY) </label>
        <input type="text" placeholder="MM" value={month} onChange={(e)=>{setMonth(e.target.value)}} /> <br />
        <input type="text" placeholder="YY" value={year} onChange={(e)=>{setYear(e.target.value)}}/>
        <label> CVC </label>
         <input type="text" placeholder="e.g 123" value={CVC} onChange={(e)=>{setCVC(e.target.value)}}/>
    </div>
    <button type='submit' onClick={myButton}>Confirm</button>
    </form>

  </div>
  <Link to="/"> <button className='homeButton'>Home</button> </Link>
  </div>
  )
}

export default FormSection
