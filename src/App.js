import Navbar from './components/Navbar';
import Saleimage from './components/Saleimage';
import Category from './components/Category';
import Recommended from './components/Recommended';
import Topics from './components/Topics';
import Popular from './components/Popular';
import Footer from './components/Footer';



const App=()=>{
   return(<>
        <Navbar/>
       <Category/>
       <Saleimage/>
      <Recommended/>
       <Topics/>
     <Popular/>
<Footer/>


</>)
    
}

export default App