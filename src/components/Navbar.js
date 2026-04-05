// navbar
const Navbar=()=>{
  return (<>
         <div className="navbar">
        <div className="navbar__s1">
            <h1 className="navbar__s1__title">Udemy</h1>

        </div>
        <div className="navbar__s2">
            
            <i className="fa-solid fa-magnifying-glass" style={{color: "rgba(0, 0, 0, 1.00)"}}></i>
            <input placeholder="search for anything here-Arts,Business....."></input>

        </div>
        <div className="navbar__s3">
            <p>Courses</p>
            <div class="mylearning">
                <p>My Learning</p>
                <div className="mylearning__popup">
                    <p>Turn what you know into the world.</p>
                    <button>Explore now!</button>
                </div>
            </div>

            <i className="fa-solid fa-cart-shopping" style={{color: "rgba(0, 0, 0, 1.00)"}}></i>
            <i className="fa-solid fa-bell" style={{color: "rgba(0, 0, 0, 1.00)"}}></i>
            <i className="fa-solid fa-user" style={{color: "rgba(0, 0, 0, 1.00)"}}></i>
        </div>
        <div className="navbar__s4">
            <i className="fa-solid fa-bars" style={{color: "rgb(6, 6, 6)"}}></i>
        </div>
    </div>
         </>)
}

export default Navbar