// // import logo from './logo.svg';
// import './App.css';
// import AuthForm from './AuthForm';


// function App() {
//   return (
//     <div>
//       <AuthForm/>
//     </div>

//   );
// }

// export default App;
import React, { useState } from "react";
import "./App.css";
import AuthForm from "./AuthForm";
import Mainpage from "./Mainpage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {!isLoggedIn ? (
        <AuthForm onLogin={() => setIsLoggedIn(true)} />
      ) : (
        <Mainpage />
      )}
    </>
  );
}

export default App;
