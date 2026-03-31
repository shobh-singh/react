import {BrowserRouter , Routes , Route, Link} from "react-router-dom"
import Home from "./Router/Home"
import About from "./Router/About"
import Contact from "./Router/Contact"
import PageNotFound from "./Router/PageNotFound"
import Product from "./Router/Product"
import Phone from "./Router/Phone"
import Laptop from "./Router/Laptop"

function App() {
  

  return (
    <>
  <BrowserRouter>
      <nav>
          <Link to="/">Home</Link> |  { "" }
          <Link to="/About">About</Link> | { "" } 
          <Link to="/Contact">Contact</Link> | { "" } 
          <Link to="/Product">Product</Link>
        </nav>

        <Routes>
           <Route path="/" element={<Home/>}></Route>
           <Route path="/About" element={<About/>}></Route>
           <Route path="/Contact" element={<Contact/>}></Route>
           <Route path="/Product" element={<Product/>}>
           
           <Route path="Phone" element={<Phone/>}></Route>
           <Route path="Laptop" element={<Laptop/>}></Route>

           </Route>
           <Route path="*" element={<PageNotFound/>}></Route>
        </Routes>
    </BrowserRouter>  
         
         

       

    </>
)
}

export default App
