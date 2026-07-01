import { useContext } from "react";
import UserContext from "../context/UserContext";

function Home(){
    const user = useContext(UserContext);
  return (
    <>
    <h1>Name is {user}</h1>
    </>
  )
}

export default Home;