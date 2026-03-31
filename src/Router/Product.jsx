import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Product = () => {
  return (
    <>
      <h2>Product Page :</h2>
      <nav>
           <Link to="Phone">Phone</Link> | {" "}
           <Link to="Laptop">Laptop</Link>
      </nav>

     <Outlet/>
    </>
  )
}

export default Product