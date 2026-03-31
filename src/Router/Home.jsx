import { useNavigate } from "react-router-dom"

const Home = () => {

    const navigate= useNavigate();

    function set()
    {
         navigate("/About")
    }

  return (
    <>
      <h1> Welcome Home page</h1>

      <button onClick={set}>Go To About Page</button>
    </>
  )
}

export default Home