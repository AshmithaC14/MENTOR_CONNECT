// // // SignIn.js
// // import React, { useState } from 'react';
// // import 'bootstrap/dist/css/bootstrap.min.css';
// // import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// // import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';

// // const SignIn = () => {
// //   const [passwordVisible, setPasswordVisible] = useState(false);
// //   const [role, setRole] = useState('');
// //   const [username, setUsername] = useState('');
// //   const [password, setPassword] = useState('');

// //   const togglePasswordVisibility = () => {
// //     setPasswordVisible(!passwordVisible);
// //   };

// //   const handleLogin = (e) => {
// //     e.preventDefault();
// //     console.log({ username, password, role });
// //   };

// //   const roundedStyle = {
// //     borderTopLeftRadius: '1.25rem',
// //     borderBottomLeftRadius: '1.25rem',
// //     borderTopRightRadius: '1.25rem',
// //     borderBottomRightRadius: '1.25rem',
// //   };

// //   const gradientBackground = {
// //     backgroundColor: 'white',
// //     background: `linear-gradient(7deg, rgba(53, 91, 192, 1) 0%, rgba(44, 130, 186, 1) 33%, 
// //     rgba(44, 130, 186, 1) 67%, rgba(53, 91, 192, 1) 100%)`,
// //     height: '100vh',
// //   };

// //   return (
// //     <div style={gradientBackground} className="d-flex justify-content-center align-items-center">
// //       <div className="col-lg-6 col-md-10 p-0">
// //         <div className="card my-2 p-0 shadow-lg" style={roundedStyle}>
// //           <div className="row mx-0 my-3 justify-content-center">
// //             <h2 className="card-title font-weight-bold">Login</h2>
// //           </div>
// //           <div className="card-body">
// //             <form onSubmit={handleLogin}>
// //               <div className="w-100 mb-3">
// //                 <input
// //                   type="text"
// //                   className="form-control"
// //                   placeholder="Username"
// //                   value={username}
// //                   onChange={(e) => setUsername(e.target.value)}
// //                 />
// //               </div>

// //               <div className="input-group mb-3">
// //                 <input
// //                   type={passwordVisible ? 'text' : 'password'}
// //                   className="form-control"
// //                   placeholder="Password"
// //                   value={password}
// //                   onChange={(e) => setPassword(e.target.value)}
// //                 />
// //                 <div className="input-group-append">
// //                   <div
// //                     className="input-group-text"
// //                     onClick={togglePasswordVisibility}
// //                     style={{ cursor: 'pointer' }}
// //                   >
// //                     <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
// //                   </div>
// //                 </div>
// //               </div>

// //               <div className="w-100 mb-3">
// //                 <select
// //                   className="form-control"
// //                   value={role}
// //                   onChange={(e) => setRole(e.target.value)}
// //                 >
// //                   <option value="" disabled>
// //                     Choose a Role
// //                   </option>
// //                   <option>Mentee</option>
// //                   <option>Mentor</option>
// //                 </select>
// //               </div>

// //               <div className="w-100 d-flex justify-content-start align-items-center mb-3">
// //                 <a href="#" className="nav-link">
// //                   Forgot your Password?
// //                 </a>
// //               </div>

// //               <div className="w-100 d-flex justify-content-between align-items-center mb-3">
// //                 <a href="#" className="btn btn-secondary float-left">
// //                   Sign Up
// //                 </a>
// //                 <button className="btn btn-primary float-right" type="submit">
// //                   Login
// //                 </button>
// //               </div>
// //             </form>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default SignIn;
// // SignIn.js
// // SignIn.js
// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
// import { initializeApp } from 'firebase/app';
// import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
// import { Link as RouterLink } from 'react-router-dom';
// // Firebase configuration
// const firebaseConfig = {
//   apiKey: 'AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI',
//   authDomain: 'mentor-connect-58496.firebaseapp.com',
//   projectId: 'mentor-connect-58496',
//   storageBucket: 'mentor-connect-58496.appspot.com',
//   messagingSenderId: '301000759950',
//   appId: '1:301000759950:web:7ea9acec9b497b8b29c7df',
//   measurementId: 'G-5ZY9K7PVC7',
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// const SignIn = () => {
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [role, setRole] = useState(''); // Keep the role dropdown intact
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState(''); // State to handle messages

//   const togglePasswordVisibility = () => {
//     setPasswordVisible(!passwordVisible);
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setMessage(''); // Reset message on login attempt

//     try {
//       const loginQuery = query(
//         collection(db, 'users'),
//         where('username', '==', username.trim()),
//         where('password', '==', password)
//       );
//       const querySnapshot = await getDocs(loginQuery);

//       if (querySnapshot.empty) {
//         setMessage('Invalid credentials. Please try again.');
//       } else {
//         const userData = querySnapshot.docs[0].data();

//         // Check if role matches the user’s role
//         if (userData.role && userData.role !== role) {
//           setMessage(`This account is not registered as a ${role}.`);
//         } else {
//           setMessage('Login successful!');
//           console.log('User data:', userData);
//           // Optional: Redirect or load the appropriate dashboard here
//         }
//       }
//     } catch (error) {
//       console.error('Error during login:', error);
//       setMessage('An error occurred during login.');
//     }
//   };

//   const roundedStyle = {
//     borderTopLeftRadius: '1.25rem',
//     borderBottomLeftRadius: '1.25rem',
//     borderTopRightRadius: '1.25rem',
//     borderBottomRightRadius: '1.25rem',
//   };

//   const gradientBackground = {
//     backgroundColor: 'white',
//     background: `linear-gradient(7deg, rgba(53, 91, 192, 1) 0%, rgba(44, 130, 186, 1) 33%, 
//     rgba(44, 130, 186, 1) 67%, rgba(53, 91, 192, 1) 100%)`,
//     height: '100vh',
//   };

//   return (
//     <div style={gradientBackground} className="d-flex justify-content-center align-items-center">
//       <div className="col-lg-6 col-md-10 p-0">
//         <div className="card my-2 p-0 shadow-lg" style={roundedStyle}>
//           <div className="row mx-0 my-3 justify-content-center">
//             <h2 className="card-title font-weight-bold">Login</h2>
//           </div>
//           <div className="card-body">
//             {message && (
//               <div
//                 className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'} text-center`}
//               >
//                 {message}
//               </div>
//             )}
//             <form onSubmit={handleLogin}>
//               <div className="w-100 mb-3">
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Username"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   required
//                 />
//               </div>

//               <div className="input-group mb-3">
//                 <input
//                   type={passwordVisible ? 'text' : 'password'}
//                   className="form-control"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                 />
//                 <div className="input-group-append">
//                   <div
//                     className="input-group-text"
//                     onClick={togglePasswordVisibility}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
//                   </div>
//                 </div>
//               </div>

//               <div className="w-100 mb-3">
//                 <select
//                   className="form-control"
//                   value={role}
//                   onChange={(e) => setRole(e.target.value)}
//                   required
//                 >
//                   <option value="" disabled>
//                     Choose a Role
//                   </option>
//                   <option value="Mentee">Mentee</option>
//                   <option value="Mentor">Mentor</option>
//                 </select>
//               </div>

//               <div className="w-100 d-flex justify-content-start align-items-center mb-3">
//                 <a href="#" className="nav-link">
//                   Forgot your Password?
//                 </a>
//               </div>

//               <div className="w-100 d-flex justify-content-between align-items-center mb-3">
//                 <a href="#" className="btn btn-secondary float-left">
//                   Sign Up
//                 </a>
//                 <button className="btn btn-primary float-right" type="submit" component={RouterLink} to="/home">
//                   Login
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignIn;
import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
import { useNavigate } from 'react-router-dom';

// Firebase configuration
const firebaseConfig = {
  apiKey: 'AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI',
  authDomain: 'mentor-connect-58496.firebaseapp.com',
  projectId: 'mentor-connect-58496',
  storageBucket: 'mentor-connect-58496.appspot.com',
  messagingSenderId: '301000759950',
  appId: '1:301000759950:web:7ea9acec9b497b8b29c7df',
  measurementId: 'G-5ZY9K7PVC7',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const SignIn = () => {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [role, setRole] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate(); // Initialize the navigation hook

  const togglePasswordVisibility = () => {
    setPasswordVisible(!passwordVisible);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');

    try {
      const loginQuery = query(
        collection(db, 'users'),
        where('username', '==', username.trim()),
        where('password', '==', password)
      );
      const querySnapshot = await getDocs(loginQuery);

      if (querySnapshot.empty) {
        setMessage('Invalid credentials. Please try again.');
      } else {
        const userData = querySnapshot.docs[0].data();

        if (userData.role && userData.role !== role) {
          setMessage(`This account is not registered as a ${role}.`);
        } else {
          setMessage('Login successful!');
          console.log('User data:', userData);

          // Navigate to the home page after successful login
          navigate('/homepage');
        }
      }
    } catch (error) {
      console.error('Error during login:', error);
      setMessage('An error occurred during login.');
    }
  };

  const roundedStyle = {
    borderTopLeftRadius: '1.25rem',
    borderBottomLeftRadius: '1.25rem',
    borderTopRightRadius: '1.25rem',
    borderBottomRightRadius: '1.25rem',
  };

  const gradientBackground = {
    backgroundColor: 'white',
    background: `linear-gradient(7deg, rgba(53, 91, 192, 1) 0%, rgba(44, 130, 186, 1) 33%, 
    rgba(44, 130, 186, 1) 67%, rgba(53, 91, 192, 1) 100%)`,
    height: '100vh',
  };

  return (
    <div style={gradientBackground} className="d-flex justify-content-center align-items-center">
      <div className="col-lg-6 col-md-10 p-0">
        <div className="card my-2 p-0 shadow-lg" style={roundedStyle}>
          <div className="row mx-0 my-3 justify-content-center">
            <h2 className="card-title font-weight-bold">Login</h2>
          </div>
          <div className="card-body">
            {message && (
              <div
                className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'} text-center`}
              >
                {message}
              </div>
            )}
            <form onSubmit={handleLogin}>
              <div className="w-100 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>

              <div className="input-group mb-3">
                <input
                  type={passwordVisible ? 'text' : 'password'}
                  className="form-control"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <div className="input-group-append">
                  <div
                    className="input-group-text"
                    onClick={togglePasswordVisibility}
                    style={{ cursor: 'pointer' }}
                  >
                    <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
                  </div>
                </div>
              </div>

              <div className="w-100 mb-3">
                <select
                  className="form-control"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  required
                >
                  <option value="" disabled>
                    Choose a Role
                  </option>
                  <option value="Mentee">Mentee</option>
                  <option value="Mentor">Mentor</option>
                </select>
              </div>

              <div className="w-100 d-flex justify-content-start align-items-center mb-3">
                <a href="#" className="nav-link">
                  Forgot your Password?
                </a>
              </div>

              <div className="w-100 d-flex justify-content-between align-items-center mb-3">
                <a href="#" className="btn btn-secondary float-left">
                  Sign Up
                </a>
                <button className="btn btn-primary float-right" type="submit">
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
// import { initializeApp } from 'firebase/app';
// import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
// import { useNavigate } from 'react-router-dom';

// // Firebase configuration
// const firebaseConfig = {
//   apiKey: 'AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI',
//   authDomain: 'mentor-connect-58496.firebaseapp.com',
//   projectId: 'mentor-connect-58496',
//   storageBucket: 'mentor-connect-58496.appspot.com',
//   messagingSenderId: '301000759950',
//   appId: '1:301000759950:web:7ea9acec9b497b8b29c7df',
//   measurementId: 'G-5ZY9K7PVC7',
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// const SignIn = () => {
//   const [passwordVisible, setPasswordVisible] = useState(false);
//   const [role, setRole] = useState('');
//   const [username, setUsername] = useState('');
//   const [password, setPassword] = useState('');
//   const [message, setMessage] = useState('');

//   const navigate = useNavigate(); // Initialize the navigation hook

//   const togglePasswordVisibility = () => {
//     setPasswordVisible(!passwordVisible);
//   };

//   const handleLogin = async (e) => {
//     e.preventDefault();
//     setMessage('');

//     try {
//       const loginQuery = query(
//         collection(db, 'users'),
//         where('username', '==', username.trim()),
//         where('password', '==', password)
//       );
//       const querySnapshot = await getDocs(loginQuery);

//       if (querySnapshot.empty) {
//         setMessage('Invalid credentials. Please try again.');
//       } else {
//         const userData = querySnapshot.docs[0].data();

//         if (userData.role && userData.role !== role) {
//           setMessage(`This account is not registered as a ${role}.`);
//         } else {
//           setMessage('Login successful!');
//           console.log('User data:', userData);

//           // Navigate based on role
//           if (role === 'Mentor') {
//             navigate('/msignup');  // Mentor signup page
//           } else if (role === 'Mentee') {
//             navigate('/signup');  // Mentee signup page
//           }
//         }
//       }
//     } catch (error) {
//       console.error('Error during login:', error);
//       setMessage('An error occurred during login.');
//     }
//   };

//   const roundedStyle = {
//     borderTopLeftRadius: '1.25rem',
//     borderBottomLeftRadius: '1.25rem',
//     borderTopRightRadius: '1.25rem',
//     borderBottomRightRadius: '1.25rem',
//   };

//   const gradientBackground = {
//     backgroundColor: 'white',
//     background: `linear-gradient(7deg, rgba(53, 91, 192, 1) 0%, rgba(44, 130, 186, 1) 33%, 
//     rgba(44, 130, 186, 1) 67%, rgba(53, 91, 192, 1) 100%)`,
//     height: '100vh',
//   };

//   return (
//     <div style={gradientBackground} className="d-flex justify-content-center align-items-center">
//       <div className="col-lg-6 col-md-10 p-0">
//         <div className="card my-2 p-0 shadow-lg" style={roundedStyle}>
//           <div className="row mx-0 my-3 justify-content-center">
//             <h2 className="card-title font-weight-bold">Login</h2>
//           </div>
//           <div className="card-body">
//             {message && (
//               <div
//                 className={`alert ${message.includes('successful') ? 'alert-success' : 'alert-danger'} text-center`}
//               >
//                 {message}
//               </div>
//             )}
//             <form onSubmit={handleLogin}>
//               <div className="w-100 mb-3">
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Username"
//                   value={username}
//                   onChange={(e) => setUsername(e.target.value)}
//                   required
//                 />
//               </div>

//               <div className="input-group mb-3">
//                 <input
//                   type={passwordVisible ? 'text' : 'password'}
//                   className="form-control"
//                   placeholder="Password"
//                   value={password}
//                   onChange={(e) => setPassword(e.target.value)}
//                   required
//                 />
//                 <div className="input-group-append">
//                   <div
//                     className="input-group-text"
//                     onClick={togglePasswordVisibility}
//                     style={{ cursor: 'pointer' }}
//                   >
//                     <FontAwesomeIcon icon={passwordVisible ? faEye : faEyeSlash} />
//                   </div>
//                 </div>
//               </div>

//               <div className="w-100 mb-3">
//                 <select
//                   className="form-control"
//                   value={role}
//                   onChange={(e) => setRole(e.target.value)}
//                   required
//                 >
//                   <option value="" disabled>
//                     Choose a Role
//                   </option>
//                   <option value="Mentee">Mentee</option>
//                   <option value="Mentor">Mentor</option>
//                 </select>
//               </div>

//               <div className="w-100 d-flex justify-content-start align-items-center mb-3">
//                 <a href="#" className="nav-link">
//                   Forgot your Password?
//                 </a>
//               </div>

//               <div className="w-100 d-flex justify-content-between align-items-center mb-3">
//                 <a href="#" className="btn btn-secondary float-left">
//                   Sign Up
//                 </a>
//                 <button className="btn btn-primary float-right" type="submit">
//                   Login
//                 </button>
//               </div>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default SignIn;
