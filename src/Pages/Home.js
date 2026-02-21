import React from 'react'

const Home = () => {
  return (
    <>
      <div>

        <img src='Gallery/backg.png' width={1350} height={750} ></img>

      </div>
      <div>
        <button style={{ position: 'absolute', top: '280px', left: '150px', border: '3px solid #90ee90', borderRadius: '10px', backgroundColor: '#90ee90', color: 'black', fontFamily: 'sans-serif', height: '45px', width: '190px' }}>Best car rental system</button>
      </div>
      <div>

        <p style={{ position: 'absolute', top: '320px', left: '150px', fontSize: '50px', color: 'white', fontFamily: 'sans-serif', marginTop: '20px' }}>Discover your next ride today</p>
      </div>

      <p style={{ position: 'absolute', top: '370px', left: '150px', fontSize: '22px', color: 'white', fontFamily: 'sans-serif', marginTop: '95px' }}>Explore our wide selection and enjoy a smooth purchasing journey, </p>
      <p style={{ position: 'absolute', top: '395px', left: '150px', fontSize: '22px', color: 'white', fontFamily: 'sans-serif', marginTop: '95px' }}>with expert assistance at every turn</p>


      {/* animation */}

      <div>

        <div style={{}}>
          <button>All cars</button>
          <button>New cars</button>
          <button>Used cars</button>
        </div>

        <div>
          <img src='https://cdn-icons-png.flaticon.com/128/17766/17766675.png' height={18} width={18}></img>
          <p>Need help?</p>
        </div>

      </div>





      <div>
        <p>Get 5% discount when <span>Ordering via APP</span></p>
      </div>

      <div>

        <p style={{ fontSize: '52px', marginLeft: '100px', fontWeight: 'bold' }} >Browse by Type</p>
        <p style={{ fontSize: '25px', marginLeft: '100px', marginTop: '-28px', opacity: '0.5' }} >Find the perfect ride for any occasion</p>




      </div>

      <div>
        <div className="row md-6 g-4 " style={{ margin: '20px 90px' }}>
          <div className="col">
            <div className="card" >
              <img src="Gallery/cross-over.png" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title" style={{ textAlign: 'center', marginBottom: "-16px", fontSize: "14px" }}>Crossover</h5>
                {/* <p className="card-text">
                  This is a longer card with supporting text below as a natural lead-in
                  to additional content. This content is a little bit longer.
                </p> */}
              </div>
            </div>
          </div>
          <div className="col" >
            <div className="card">
              <img src="Gallery/hatchback.png" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title" style={{ textAlign: 'center', marginBottom: "-16px", fontSize: "14px" }}>Hatchback</h5>
                {/* <p className="card-text">
                  This is a longer card with supporting text below as a natural lead-in
                  to additional content. This content is a little bit longer.
                </p> */}
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img src="Gallery/sedan.png" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title" style={{ textAlign: 'center', marginBottom: "-16px", fontSize: "14px" }}>Sedan</h5>
                {/* <p className="card-text">
                  This is a longer card with supporting text below as a natural lead-in
                  to additional content. This content is a little bit longer.
                </p> */}
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img src="Gallery/SUV.png" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title" style={{ textAlign: 'center', marginBottom: "-16px", fontSize: "14px" }}>Suv</h5>
                {/* <p className="card-text">
                  This is a longer card with supporting text below as a natural lead-in
                  to additional content. This content is a little bit longer.
                </p> */}
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img src="Gallery/sport.png" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title" style={{ textAlign: 'center', marginBottom: "-16px", fontSize: "14px" }}>Sport</h5>
                {/* <p className="card-text">
                  This is a longer card with supporting text below as a natural lead-in
                  to additional content. This content is a little bit longer.
                </p> */}
              </div>
            </div>
          </div>
          <div className="col">
            <div className="card">
              <img src="Gallery/minivan.png" className="card-img-top" alt="..." />
              <div className="card-body">
                <h5 className="card-title" style={{ textAlign: 'center', marginBottom: "-16px", fontSize: "14px" }}>minivan</h5>
                {/* <p className="card-text">
                  This is a longer card with supporting text below as a natural lead-in
                  to additional content. This content is a little bit longer.
                </p> */}
              </div>
            </div>
          </div>
        </div>

      </div>

      <div style={{ height: '1px', width: 'auto', backgroundColor: 'lightgray', marginTop: '100px' }}>

      </div>

      <div style={{ fontSize: '52px', marginLeft: '100px', fontWeight: 'bolder', marginTop: '60px' }} >
        <h1>Popular Vehicles</h1>
        <p style={{ fontSize: '25px', marginLeft: '1px', marginTop: '-10px', opacity: '0.5' }} >Favorite vehicles based on customer reviews</p>
        <div>
          {/* button side in cars */}
        </div>
      </div>

      {/* car details */}
      <div>
             <div className="card mb-2" style={{ maxWidth: 540 }}>
  <div className="row g-0">
    <div className="col-md-4">
      <img src="..." className="img-fluid rounded-start" alt="..." />
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          This is a wider card with supporting text below as a natural lead-in
          to additional content. This content is a little bit longer.
        </p>
        <p className="card-text">
          <small className="text-body-secondary">Last updated 3 mins ago</small>
        </p>
      </div>
    </div>
  </div>
  <div className="row g-0">
    <div className="col-md-4">
      <img src="..." className="img-fluid rounded-start" alt="..." />
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title">Card title</h5>
        <p className="card-text">
          This is a wider card with supporting text below as a natural lead-in
          to additional content. This content is a little bit longer.
        </p>
        <p className="card-text">
          <small className="text-body-secondary">Last updated 3 mins ago</small>
        </p>
      </div>
    </div>
  </div>
</div>




      </div>
    </>
  )
}

export default Home;