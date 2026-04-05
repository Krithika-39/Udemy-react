//sale-image section 

import sale from "../assets/images/sale-image.png"

const Saleimage=()=>{
    return(<>
    <div className="sale-image">
        <img src={sale} alt="sale"/>
        <div className="sale-image__offer">
            <h1 className="sale-image__title">Udemy Flash sale! only 24 hours to save.</h1>
            <p>Take your next step with the skills of today
                (and tomorrow). Courses from ₹449 ends soon.</p>
            <button>Know more</button>
        </div>

    </div>
    </>)
    
}
export default Saleimage