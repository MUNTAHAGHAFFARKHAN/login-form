import React, { useState } from "react";
// import Mainpage from "./Mainpage";

export default function AuthForm({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  // const [showCards, setShowCards] = useState(false);
  


  return (
    <div className="container">
  <div className="form-container">

        <div className="form-toggle">
          <button
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            SignUp
          </button>
        </div>

        {isLogin ? (
          <>
            <div className="form">
              <h2>Login Form</h2>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <a href="#">Forgot Password?</a>
              {/* <button onClick={() => setShowCards(true)}>Login</button> */}
              <button type="button" onClick={onLogin}>Login</button>



              <p>
                Not a Member?{" "}
                <a href="#" onClick={() => setIsLogin(false)}>
                  SignUp Now
                </a>{" "}
              </p>
            </div>
          </>
        ) : (
          <>
            <div className="form">
              <h2>SignUp Form</h2>
              <input type="email" placeholder="Email" />
              <input type="password" placeholder="Password" />
              <input type="password" placeholder="Confirm Password" />
              {/* <button onClick={() => setShowCards(true)}>SignUp</button> */}
              <button type="button" onClick={onLogin}>SignUp</button>



            </div>
          </>
        )}
      </div>
      {/* {showCards && <Mainpage />} */}



    </div>
  );
}
