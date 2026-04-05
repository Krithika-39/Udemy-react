//recommended

import one from "../assets/images/c1.jpg"
import two from "../assets/images/c2.jpg"
import three from "../assets/images/c3.jpg"
import four from "../assets/images/c4.jpg"



 const Recommended=()=>{
    return(<>
    <div className="recommended">
        <h1 className="recommended__title">Recommended for you</h1>
        <p>pick the best</p>
        <div className="recommended__container">
            <div className="course-card">
                <img src={one} alt="one"/>
                <h3>Python Data Visualization Masterclass 2026</h3>
                <p>William Howard</p>
                <p>4 ⭐⭐⭐⭐</p>
                <p>₹4999 <del> ₹8000</del></p>
            </div>
            <div className="course-card">
                <img src={two} alt="two"/>
                <h3>Learn Python Programming Masterclass 2026</h3>
                <p>William Howard</p>
                <p>3⭐⭐⭐</p>
                <p>₹4999 <del> ₹7000</del></p>
            </div>
            <div className="course-card">
                <img src={three} alt="three"/>
                <h3>Microsoft Excel-Begineer to advance 2026</h3>
                <p>William Howard</p>
                <p>4 ⭐⭐⭐⭐</p>
                <p>₹4999 <del> ₹6000</del></p>
            </div>
            <div className="course-card">
                <img src={four} alt="four"/>
                <h3>The Digital Marketing Masterclass 2026</h3>
                <p>William Howard</p>
                <p>3 ⭐⭐⭐</p>
                <p>₹4999 <del> ₹6000</del></p>
            </div>
        </div>

    </div>

    </>)
 }
 export default Recommended