// // import React, { useState } from "react";
// // import { Link, useNavigate } from "react-router-dom";
// // import { useDispatch, useSelector } from "react-redux";
// // import { loginUser } from "../store/slices/authSlice";

// // function Login() {
// //   const [username, setUsername] = useState("");
// //   const [password, setPassword] = useState("");

// //   const dispatch = useDispatch();
// //   const navigate = useNavigate();

// //   const { status, error } = useSelector((state) => state.auth);

// //   const handleSubmit = async (e) => {
// //     e.preventDefault();

// //     const result = await dispatch(
// //       loginUser({
// //         username,
// //         password,
// //       })
// //     );

// //     if (loginUser.fulfilled.match(result)) {
// //       navigate("/warehouses");
// //     }
// //   };

// //   return (
// //     <div className="login-page">

// //       <div className="login-visual">

// //         <img
// //           src="/cargocloud-login-visual.png"
// //           alt="CargoCloud Global Logistics"
// //           className="login-visual-image"
// //         />

// //         <div className="visual-overlay"></div>

// //         <div className="visual-content">

// //           <div className="brand-logo">
// //             <div className="brand-box">C</div>

// //             <div>
// //               <h1>
// //                 Cargo<span>Cloud</span>
// //               </h1>

// //               <p>Smarter Logistics. A Connected World.</p>
// //             </div>
// //           </div>

// //           <div className="hero-content">
// //             <h2>
// //               Global Shipping
// //               <br />
// //               Made <span>Simple</span>
// //             </h2>

// //             <p>
// //               Track. Manage. Deliver.
// //               <br />
// //               All from one powerful platform.
// //             </p>
// //           </div>

// //           <div className="feature-row">

// //             <div className="feature-item">
// //               <div className="feature-icon">🌍</div>

// //               <div>
// //                 <strong>Worldwide</strong>
// //                 <small>Coverage</small>
// //               </div>
// //             </div>

// //             <div className="feature-item">
// //               <div className="feature-icon">🛡</div>

// //               <div>
// //                 <strong>Secure</strong>
// //                 <small>& Reliable</small>
// //               </div>
// //             </div>

// //             <div className="feature-item">
// //               <div className="feature-icon">⚡</div>

// //               <div>
// //                 <strong>Real-Time</strong>
// //                 <small>Tracking</small>
// //               </div>
// //             </div>

// //             <div className="feature-item">
// //               <div className="feature-icon">📊</div>

// //               <div>
// //                 <strong>Smarter</strong>
// //                 <small>Operations</small>
// //               </div>
// //             </div>

// //           </div>

// //           <div className="shipping-stats">

// //             <div className="shipping-stat">
// //               <strong>24+</strong>
// //               <span>Countries Served</span>
// //             </div>

// //             <div className="shipping-stat">
// //               <strong>1,200+</strong>
// //               <span>Shipments Delivered</span>
// //             </div>

// //             <div className="shipping-stat">
// //               <strong>98%</strong>
// //               <span>On-Time Delivery</span>
// //             </div>

// //             <div className="shipping-stat">
// //               <strong>24/7</strong>
// //               <span>Tracking Support</span>
// //             </div>

// //           </div>

// //           <div className="visual-footer">
// //             <strong>CargoCloud</strong>
// //             <span></span>
// //             <p>Your Global Logistics Partner</p>
// //           </div>

// //         </div>
// //       </div>

// //       <div className="login-section">

// //         <div className="login-card">

// //           <div className="mobile-brand">

// //             <div className="brand-box">C</div>

// //             <h1>
// //               Cargo<span>Cloud</span>
// //             </h1>

// //           </div>

// //           <div className="login-heading">

// //             <h2>Welcome Back!</h2>

// //             <p>
// //               Sign in to your account to continue
// //             </p>

// //           </div>

// //           {error && (
// //             <div className="login-error">
// //               {error}
// //             </div>
// //           )}

// //           <form onSubmit={handleSubmit}>

// //             <div className="login-input-group">

// //               <label htmlFor="username">
// //                 Username
// //               </label>

// //               <div className="input-wrapper">

// //                 <span className="input-icon">
// //                   ✉
// //                 </span>

// //                 <input
// //                   id="username"
// //                   type="text"
// //                   value={username}
// //                   onChange={(e) => setUsername(e.target.value)}
// //                   placeholder="Enter your username"
// //                   required
// //                 />

// //               </div>

// //             </div>

// //             <div className="login-input-group">

// //               <label htmlFor="password">
// //                 Password
// //               </label>

// //               <div className="input-wrapper">

// //                 <span className="input-icon">
// //                   🔒
// //                 </span>

// //                 <input
// //                   id="password"
// //                   type="password"
// //                   value={password}
// //                   onChange={(e) => setPassword(e.target.value)}
// //                   placeholder="Enter your password"
// //                   required
// //                 />

// //               </div>

// //             </div>

// //             <div className="login-options">

// //               <label className="remember-option">

// //                 <input type="checkbox" />

// //                 <span>
// //                   Remember me
// //                 </span>

// //               </label>

// //               <button
// //                 type="button"
// //                 className="forgot-button"
// //               >
// //                 Forgot password?
// //               </button>

// //             </div>

// //             <button
// //               type="submit"
// //               className="login-submit"
// //               disabled={status === "loading"}
// //             >

// //               {status === "loading" ? (
// //                 "Signing In..."
// //               ) : (
// //                 <>
// //                   Sign In
// //                   <span>→</span>
// //                 </>
// //               )}

// //             </button>

// //           </form>

// //           <div className="login-divider">

// //             <span></span>

// //             <p>or</p>

// //             <span></span>

// //           </div>

// //           <div className="login-register">

// //             <p>
// //               Don't have an account?

// //               <Link to="/register">
// //                 Register
// //               </Link>
// //             </p>

// //           </div>

// //         </div>

// //       </div>

// //     </div>
// //   );
// // }

// // export default Login;
// import React, { useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { Link, useNavigate } from "react-router-dom";
// import { loginUser } from "../store/slices/authSlice";

// function Login() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();

//   const { status, error } = useSelector((state) => state.auth);

//   const [username, setUsername] = useState("");
//   const [password, setPassword] = useState("");

//   const handleSubmit = async (event) => {
//     event.preventDefault();

//     const result = await dispatch(
//       loginUser({
//         username,
//         password,
//       })
//     );

//     if (loginUser.fulfilled.match(result)) {
//       navigate("/warehouses");
//     }
//   };

//   return (
//     <div className="auth-page">
//       <div className="auth-card">
//         <h1>CargoCloud</h1>

//         <h2>Login</h2>

//         <p>Sign in to your CargoCloud account</p>

//         {error && (
//           <div className="alert alert-error" role="alert">
//             {error}
//           </div>
//         )}

//         <form onSubmit={handleSubmit}>
//           <div className="form-group">
//             <label htmlFor="username">
//               Username
//             </label>

//             <input
//               id="username"
//               name="username"
//               type="text"
//               placeholder="Enter username"
//               value={username}
//               onChange={(event) =>
//                 setUsername(event.target.value)
//               }
//               required
//             />
//           </div>

//           <div className="form-group">
//             <label htmlFor="password">
//               Password
//             </label>

//             <input
//               id="password"
//               name="password"
//               type="password"
//               placeholder="Enter password"
//               value={password}
//               onChange={(event) =>
//                 setPassword(event.target.value)
//               }
//               required
//             />
//           </div>

//           <button
//             type="submit"
//             className="auth-button"
//             disabled={status === "loading"}
//           >
//             {status === "loading"
//               ? "Signing In..."
//               : "Sign In"}
//           </button>
//         </form>

//         <p className="auth-link">
//           Don't have an account?{" "}
//           <Link to="/register">Register</Link>
//         </p>
//       </div>
//     </div>
//   );
// }

// export default Login;
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../store/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { status, error } = useSelector((state) => state.auth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    const result = await dispatch(
      loginUser({
        username,
        password,
      })
    );

    if (loginUser.fulfilled.match(result)) {
      navigate("/warehouses");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Cargo Cloud</h1>

        <h2>Login</h2>

        <p>Sign in to your CargoCloud account</p>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter username"
              value={username}
              onChange={(event) =>
                setUsername(event.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />
          </div>

          <button
            type="submit"
            className="auth-button"
            disabled={status === "loading"}
          >
            {status === "loading"
              ? "Signing In..."
              : "Sign In"}
          </button>
        </form>

        <p className="auth-link">
          Don't have an account?{" "}
          <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;