import React from 'react'
import '../styles/footer.css'
import footerlogo from '../images/navlogo.jpg'

function Footer() {
    return (
        <div>
            <hr />
            <div className='footer-container'>
                <div className='footer-sub'>
                    <img src={footerlogo} height={160} width={200} />
                    <p>Smart financial solutions designed to simplify your journey, offering convenience, reliability, and better control over your finances every day.</p>
                    <h4>Social Links</h4><br />
                    <img src='https://tse4.mm.bing.net/th/id/OIP.M-LEbT4r3BrlMUHgBkWmzgHaE8?pid=Api&P=0&h=180' height={100} className='img22' />
                </div>
                <div className='footer-sub2'>
                    <h4>Quick Links</h4>
                    <a>Home</a><br />
                    <a>About Us</a><br />
                    <a>Career</a><br />
                    <a>Loan Category</a><br />
                    <a>Contact Us</a><br />
                </div>
                <div className='footer-sub2'>
                    <h4>Loan Services</h4>
                    <a>Loan Against Property</a><br />
                    <a>Loan Against Car</a><br />
                    <a>Micro Loan</a><br />
                    <a>Two Wheeler Loan</a><br />
                    <a>Car Loan</a><br/>
                    <a>Gold Loan</a><br />
                    <a>Personal Loan</a><br />
                    <a>Business Loan</a><br />
                    <a>Debt consolidation loan</a><br />
                </div>
                <div className='footer-sub2'>
                    <h4>Other Services</h4>
                    <a>Credit Card</a><br />
                    <a>Fixed Deposit</a><br />
                    <a>Recurring Deposit</a><br />
                    <a>Cumulative Deposit</a><br />
                    <a>Loan Calculator</a><br />
                </div>
                <div className='footer-sub4'>
                    <img src='https://tse2.mm.bing.net/th/id/OIP.42R6HSNMjJVWIn3wtJZhfgHaHa?pid=Api&P=0&h=180' height={25} />
                    <div className='sub4-text'>
                        <h5>Corp Add</h5>
                        <p>No13A, Bharathi Colony Rd, Peelamedu, Coimbatore, Tamil Nadu - 641004</p>
                    </div>
                </div>

            </div>
            <hr/>
            <div className='footer-down'>
           <p>Copyright 2026, Credit 360. All Rights Reseved</p>
           <div><p>Web Design & Development</p><br/>
           <h4 className='downh4'>AVANEXA</h4>
           </div>
           
        </div>
        </div>
    )
}

export default Footer
