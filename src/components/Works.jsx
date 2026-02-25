import React from 'react'
import '../styles/works.css'
function Works() {
    return (
        <div>
            <h2 className='worksh2'>How the services works</h2>
            <div className='works-section'>
                <div className='ws-one'>
                    <img src='https://images.pexels.com/photos/6964105/pexels-photo-6964105.jpeg' height={220} width={330} />
                    <h3>Apply Online</h3>
                    <p>Fill out a simple online application with your basic details quickly, securely, and without any paperwork or delays.</p>
                </div>
                <div className='ws-one'>
                    <img src='https://images.pexels.com/photos/6266283/pexels-photo-6266283.jpeg' height={220} width={330} />
                <h3>Compare Best Offers</h3>
                <p>Browse multiple loan options, compare interest rates, tenure, and benefits, then choose the best offer suited for you.</p>
                </div>
                <div className='ws-one'>
                    <img src='https://images.pexels.com/photos/53621/calculator-calculation-insurance-finance-53621.jpeg' height={220} width={330} />
                <h3>Get Approved & Funded</h3>
                <p >Receive quick approval after selection and have funds transferred directly to your account with minimal processing time.</p>
                </div>
            </div>
            <div className='down-container2'>
                <img src='https://media.istockphoto.com/id/1402830853/photo/blue-growth-graph-business-chart-data-diagram-on-success-financial-presentation-background.jpg?s=2048x2048&w=is&k=20&c=wk0SEptmhsYlA4JVkm_xeLWz12fF6xFn_QgniqPGiTs=' height={600} width={1513}/>
               
               <div className='down-bannertext'><h3 >Ready to Make Smarter Financial?</h3>
                <p>Compare loans, credit cards, deposits, and use smart calculators — all on one secure platform trusted by millions.</p>
                <button>Explore Financial Services</button>
                
           </div>
            </div>
        </div>
    )
}

export default Works
