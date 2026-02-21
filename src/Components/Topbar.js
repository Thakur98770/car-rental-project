import React from 'react'

const Topbar = () => {
  return (
    <>
    <div style={{display:'flex',flexWrap:'wrap',gap:'70px',backgroundColor:'grey',}}>

     <div style={{display:'flex',marginLeft:'80px'}}>

      <img src='https://cdn-icons-png.flaticon.com/128/8034/8034691.png' height={20} width={20} style={{marginTop:'1px'}}></img>
      <p>+919877026241</p>
     </div>

     
      <div style={{display:'flex'}}>

        <img src='https://cdn-icons-png.flaticon.com/128/3916/3916611.png' height={20} width={20} style={{marginTop:'1px'}}></img>
        <p>sale@carrental.com</p>

      </div>

      <div style={{display:'flex',gap:'5px'}}>
        <img src='https://cdn-icons-png.flaticon.com/128/5074/5074897.png' height={21} width={21} style={{marginTop:'1px'}}></img>
        <p>More than <span style={{color:'green'}}> 800+ </span> special collection cars in this summer</p>

        <button style={{height:'25px',border:'2px solid green',borderRadius:'10px',backgroundColor:'green'}}>Access Now</button>
      </div>
      
      <div>
      
        <p>EN</p>
        
      </div>
      <div>
        <p>USD</p></div>


    </div>
    
    
    
    
    </>
  )
}

export default Topbar;
