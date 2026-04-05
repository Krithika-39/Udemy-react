//popular
import pone from "../assets/images/p1.jpg"
import ptwo from "../assets/images/p2.jpg"
import pthree from "../assets/images/p3.jpg"
import pfour from "../assets/images/p4.jpg"

import one from "../assets/images/c1.jpg"
import two from "../assets/images/c2.jpg"
import three from "../assets/images/c3.jpg"
import four from "../assets/images/c4.jpg"

 

const Popular=()=>{
    return (<>
    <div className="popular">
        <h1 className="popular__title">Most Popular For You</h1>
        <p className="popular__subtitle">Pick The best Fit</p>
        <div className="popular__containner">
            <div className="course-card">
                <img src={pone} alt="pone"/>
                <h3>The complete Agent and MCP course 2026</h3>
                <p>William Howard</p>
                <p>5⭐⭐⭐⭐ ⭐</p>
                <p>₹4999 <del> ₹8000</del></p>
            </div>
            <div className="course-card">
                <img src={ptwo} alt="ptwo"/>
                <h3>The complete Python Bootstrap 2026</h3>
                <p>William Howard</p>
                <p>4 ⭐⭐⭐⭐</p>
                <p>₹4999 <del> ₹7000</del></p>
            </div>
            <div className="course-card">
                <img src={pthree} alt="pthree"/>
                <h3>Full-Stack Development BootStamp 2026</h3>
                <p>William Howard</p>
                <p>4 ⭐⭐⭐⭐</p>
                <p>₹4999 <del> ₹6000</del></p>
            </div>
            <div className="course-card">
                <img src={pfour} alt="pfour"/>
                <h3>The Complete AI Engineer BootStamp 2026</h3>
                <p>William Howard</p>
                <p>4 ⭐⭐⭐⭐</p>
                <p>₹4999 <del> ₹6000</del></p>
            </div>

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
export default Popular