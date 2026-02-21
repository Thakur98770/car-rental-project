import React from 'react'

const About = () => {
  return (
    <>
    <div style={{marginTop:'50px',marginLeft:'28px'}}>
    <img src='Gallery/Abouti.png' width={1300} height={480} style={{borderRadius:'10px',}}></img>
    </div>
    <div style={{position:'absolute',top:'420px',left:'90px',fontWeight:'bolder',color:'white'}}>
        <p style={{fontSize:'40px'}}>About Us</p>
    </div>
    <div style={{position:'absolute',top:'480px',left:'90px',fontWeight:'bolder',color:'white'}}>
        <p>Get the latest news, update and tips </p>
    </div>

    {/* mid */}

    <div style={{position:'absolute',top:'655px',left:'560px'}}>
        <button style={{borderRadius:'10px',backgroundColor:'white',border:'1px solid white'}}>{`Home >`}  <span> About Us</span></button>
    </div>

    {/* second page */}


    <div style={{display:'flex'}}>
  
     <div style={{marginTop:'120px',marginLeft:'50px'}}>
      <h3 style={{fontSize:'40px',fontFamily:'sans-serif',fontWeight:'bold',marginLeft:'50px'}}>The Future of <br></br><span style={{color:'#70f46d'}}>Car Rental</span>is Here</h3>
     </div>
     
     <div style={{width:'47%',marginTop:'120px',marginLeft:'200px',fontSize:'16px',fontFamily:'sans-serif'}}>
      <p>Welcome to Carento, your trusted partner in car rentals. Since our founding, we have been committed to providing our customers with a seamless and reliable car rental experience. Whether you're planning a business trip, a family vacation, or just need a vehicle for everyday use, we offer a wide range of vehicles to meet your needs.</p>
     </div>


    </div>

      {/* image section */}

      <div style={{display:'flex',marginTop:'40px'}}>
        <img src='Gallery/Aboutimg.png' style={{height:'361px',width:'336px',marginLeft:'100px',borderRadius:'10px'}}></img>

        <img src='Gallery/Aboutimg2.png' style={{height:'361px',width:'336px',marginLeft:'60px',borderRadius:'10px'}}></img>

        <img src='Gallery/Aboutimg.png' style={{height:'361px',width:'336px',marginLeft:'60px',borderRadius:'10px'}}></img>
      </div>
    </>
  )
}

export default About;