import React from 'react'

const Ourservices = () => {
  return (
    <>
    
    <div>
       <img src='Gallery/Ourservices.png' style={{marginTop:'40px',borderRadius:'10px'}}></img>

    </div>
    <div style={{position:'absolute',top:"345px",left:'50px'}}>
        <h2 style={{fontSize:'52px'}}>Our Services</h2>
        <p style={{fontSize:'18px'}}>Perfect service, top experts</p>
    </div>
    

     {/* mid */}

    <div style={{position:'absolute',top:'600px',left:'560px'}}>
        <button style={{borderRadius:'10px',backgroundColor:'white',border:'1px solid white'}}>{`Home >`}  <span> About Us</span></button>
    </div>

    <div>
      <p style={{fontSize:'44px',marginTop:'20px'}}>Comprehensive <span style={{color:'#70f46d'}}>Car Rental</span> <br></br> Services to Meet All Your Needs</p>
    </div>
    
    
    </>
  )
}

export default Ourservices
