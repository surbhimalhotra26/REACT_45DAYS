import Home from "./component/Home";
import UserContext from "./context/UserContext";

function App() {
  let user = "Surbhi";
  return (
    <>
      <UserContext.Provider value={user}>
        <Home></Home>
      </UserContext.Provider>
    </>
  )
}

export default App;