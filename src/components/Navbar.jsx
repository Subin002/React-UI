import React from 'react'
import navlogo from '../images/navlogo.jpg'
import "../styles/nav.css"

function Navbar() {
    return (
        <div>
            <div className='nav1'>
                <img src={navlogo} alt='navlogo' className='navlogo' />
                <p>Loans</p>
                <p>Credit Cards</p>
                <p>Credit Score</p>
                <p>Learn & Resources</p>
                <p>Investment</p>
                <button className='loginbtn'>Login</button>

            </div>

        </div>
    )
}

export default Navbar
