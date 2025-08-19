// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, addDoc } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI",
//   authDomain: "mentor-connect-58496.firebaseapp.com",
//   projectId: "mentor-connect-58496",
//   storageBucket: "mentor-connect-58496.appspot.com",
//   messagingSenderId: "301000759950",
//   appId: "1:301000759950:web:7ea9acec9b497b8b29c7df",
//   measurementId: "G-5ZY9K7PVC7"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// const SignUp = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     shortBio: '',
//     dob: '',
//     gender: '',
//     email: '',
//     contact: '',
//     username: '',
//     password: '',
//     confirmPassword: '',
//   });

//   const [profileImage, setProfileImage] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setProfileImage(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleClearImage = () => {
//     setProfileImage(null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { password, confirmPassword, firstName, email } = formData;

//     // Check if passwords match
//     if (password !== confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     if (firstName && email) {
//       try {
//         // Add a new document with a generated ID in the "users" collection
//         await addDoc(collection(db, "users"), {
//           ...formData,
//           profileImage,
//           // In a real application, password should be hashed
//         });
//         alert('Form submitted successfully!');
//         // Reset the form or redirect the user if needed
//         setFormData({
//           firstName: '',
//           lastName: '',
//           shortBio: '',
//           dob: '',
//           gender: '',
//           email: '',
//           contact: '',
//           username: '',
//           password: '',
//           confirmPassword: '',
//         });
//         setProfileImage(null);
//       } catch (e) {
//         console.error("Error adding document: ", e);
//         setError('Error submitting the form. Please try again.');
//       }
//     } else {
//       setError('Please fill in all required fields.');
//     }
//   };

//   return (
//     <div className="container">
//       <form onSubmit={handleSubmit} noValidate>
//         <div style={{
//           backgroundColor: '#f8f9fa',
//           borderRadius: '8px',
//           padding: '20px',
//           boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
//         }}>
//           <div className="row w-75 mb-4 mt-4 d-flex justify-content-around align-items-center">
//             <h2 style={{ color: 'black', fontWeight: 'bold' }}>Signup as Mentor</h2>
//           </div>

//           {error && <div className="alert alert-danger">{error}</div>}

//           <div className="row w-75 mb-4">
//             <div className="col px-0">
//               <div className="d-flex align-items-center justify-content-around">
//                 <img
//                   src={profileImage || 'https://via.placeholder.com/100'} // Placeholder if no image is uploaded
//                   alt="Profile"
//                   style={{
//                     borderRadius: '50%',
//                     backgroundColor: 'white',
//                     width: '100px',
//                     height: '100px',
//                     border: '5px solid white',
//                   }}
//                 />
//               </div>

//               <div className="d-flex align-items-center justify-content-around mt-4">
//                 <div className="input-group w-100">
//                   <div className="custom-file">
//                     <input
//                       type="file"
//                       className="custom-file-input m-2"
//                       id="upload-mentor"
//                       onChange={handleImageUpload}
//                     />
//                     <label className="custom-file-label" htmlFor="upload-mentor">Choose</label>
//                   </div>
//                   <div className="input-group-append">
//                     <button className="btn btn-danger" type="button" onClick={handleClearImage}>
//                       Clear
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="row w-75">
//             <label htmlFor="name-mentor">Name <span>*</span></label>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-2 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <input
//                 type="text"
//                 name="firstName"
//                 placeholder="First Name"
//                 className="form-control"
//                 value={formData.firstName}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="col-12 px-0 col-md-6 pr-md-0 pl-md-3">
//               <input
//                 type="text"
//                 name="lastName"
//                 placeholder="Last Name"
//                 className="form-control"
//                 value={formData.lastName}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col px-0">
//               <label htmlFor="shortbio-mentor">Short Bio <span>*</span></label>
//               <input
//                 type="text"
//                 name="shortBio"
//                 className="form-control"
//                 value={formData.shortBio}
//                 onChange={handleChange}
//                 required
//                 minLength="30"
//                 maxLength="80"
//               />
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="dob-mentor">Date of Birth <span>*</span></label>
//               <input
//                 type="date"
//                 name="dob"
//                 className="form-control"
//                 value={formData.dob}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-12 px-0 col-md-6 pr-md-0 pl-md-3">
//               <label htmlFor="gender-group-mentor" className="mb-2">Gender <span>*</span></label>
//               <div className="d-flex justify-content-around" id="gender-group-mentor">
//                 <div className="custom-control custom-radio custom-control-inline">
//                   <input
//                     type="radio"
//                     className="custom-control-input"
//                     name="gender"
//                     id="male-mentor"
//                     value="male"
//                     onChange={handleChange}
//                   />
//                   <label className="custom-control-label" htmlFor="male-mentor">Male</label>
//                 </div>
//                 <div className="custom-control custom-radio custom-control-inline">
//                   <input
//                     type="radio"
//                     className="custom-control-input"
//                     name="gender"
//                     id="female-mentor"
//                     value="female"
//                     onChange={handleChange}
//                   />
//                   <label className="custom-control-label" htmlFor="female-mentor">Female</label>
//                 </div>
//                 <div className="custom-control custom-radio custom-control-inline">
//                   <input
//                     type="radio"
//                     className="custom-control-input"
//                     name="gender"
//                     id="others-mentor"
//                     value="others"
//                     onChange={handleChange}
//                   />
//                   <label className="custom-control-label" htmlFor="others-mentor">Others</label>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="email-mentor">Email <span>*</span></label>
//               <input
//                 type="email"
//                 name="email"
//                 className="form-control"
//                 id="email-mentor"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-12 px-0 mb-4 col-md-6 pr-md-0 pl-md-3">
//               <label htmlFor="contact-mentor">Contact <span>*</span></label>
//               <input
//                 type="tel"
//                 name="contact"
//                 className="form-control"
//                 id="contact-mentor"
//                 value={formData.contact}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="username-mentor">Username <span>*</span></label>
//               <input
//                 type="text"
//                 name="username"
//                 className="form-control"
//                 id="username-mentor"
//                 value={formData.username}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-12 px-0 mb-4 col-md-6 pr-md-0 pl-md-3">
//               <label htmlFor="password-mentor">Password <span>*</span></label>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 className="form-control"
//                 id="password-mentor"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//               />
//               <button type="button" className="btn btn-link" onClick={() => setShowPassword(!showPassword)}>
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="confirmPassword-mentor">Confirm Password <span>*</span></label>
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 name="confirmPassword"
//                 className="form-control"
//                 id="confirmPassword-mentor"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 required
//               />
//               <button type="button" className="btn btn-link" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
//                 {showConfirmPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <button type="submit" className="btn btn-primary">Sign Up</button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SignUp;


// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, addDoc } from "firebase/firestore";

// const firebaseConfig = {
//   apiKey: "AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI",
//   authDomain: "mentor-connect-58496.firebaseapp.com",
//   projectId: "mentor-connect-58496",
//   storageBucket: "mentor-connect-58496.appspot.com",
//   messagingSenderId: "301000759950",
//   appId: "1:301000759950:web:7ea9acec9b497b8b29c7df",
//   measurementId: "G-5ZY9K7PVC7"
// };

// // Initialize Firebase
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// const SignUp = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     shortBio: '',
//     dob: '',
//     gender: '',
//     email: '',
//     contact: '',
//     username: '',
//     password: '',
//     confirmPassword: '',
//   });

//   const [profileImage, setProfileImage] = useState(null);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);
//   const [error, setError] = useState('');

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) {
//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setProfileImage(reader.result);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleClearImage = () => {
//     setProfileImage(null);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { password, confirmPassword, firstName, email } = formData;

//     // Check if passwords match
//     if (password !== confirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     if (firstName && email) {
//       try {
//         // Add a new document with a generated ID in the "users" collection
//         await addDoc(collection(db, "users"), {
//           ...formData,
//           profileImage,
//           // In a real application, password should be hashed
//         });
//         alert('Form submitted successfully!');
//         // Reset the form or redirect the user if needed
//         setFormData({
//           firstName: '',
//           lastName: '',
//           shortBio: '',
//           dob: '',
//           gender: '',
//           email: '',
//           contact: '',
//           username: '',
//           password: '',
//           confirmPassword: '',
//         });
//         setProfileImage(null);
//       } catch (e) {
//         console.error("Error adding document: ", e);
//         setError('Error submitting the form. Please try again.');
//       }
//     } else {
//       setError('Please fill in all required fields.');
//     }
//   };

//   return (
//     <div className="container">
//       <form onSubmit={handleSubmit} noValidate>
//         <div style={{
//           backgroundColor: '#f8f9fa',
//           borderRadius: '8px',
//           padding: '20px',
//           boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
//         }}>
//           <div className="row w-75 mb-4 mt-4 d-flex justify-content-around align-items-center">
//             <h2 style={{ color: 'black', fontWeight: 'bold' }}>Signup as Mentor</h2>
//           </div>

//           {error && <div className="alert alert-danger">{error}</div>}

//           <div className="row w-75 mb-4">
//   <div className="col px-0">
//   <div
//   style={{
//     display: 'flex',         // Use flexbox to align content
//     justifyContent: 'center', // Center horizontally
//     alignItems: 'center',     // Optional: Align items vertically
//     position: 'relative',
//     width: '100%',
//     height: '150px',
//     marginBottom: '20px',
//   }}
// >
// <img
//   src={profileImage || 'https://via.placeholder.com/150'} // Placeholder if no image is uploaded
//   alt="Profile"
//   style={{
//     borderRadius: '50%',      // Makes the image circular
//     width: '150px',            // Adjust size as needed
//     height: '150px',           // Ensures height matches width
//     objectFit: 'cover',        // Ensures the image covers the entire circular area
//     backgroundColor: 'white',  // Background in case image fails to load
//     border: '5px solid white', // Optional border styling
//     boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.1)', // Optional shadow for aesthetics
//   }}
// />

//     </div>

//     <div className="input-group mb-3">
//       <input
//         type="file"
//         className="form-control"
//         id="upload-mentor"
//         onChange={handleImageUpload}
//         style={{
//           padding: '10px',
//           borderRadius: '8px',
//           border: '1px solid #ced4da',
//           backgroundColor: '#fff',
//           cursor: 'pointer',
//         }}
//       />
//       <button
//         className="btn btn-danger"
//         type="button"
//         onClick={handleClearImage}
//         style={{ marginLeft: '10px' }}
//       >
//         Clear
//       </button>
//     </div>
//   </div>
// </div>


//           <div className="row w-75">
//             <label htmlFor="name-mentor">Name <span>*</span></label>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-2 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <input
//                 type="text"
//                 name="firstName"
//                 placeholder="First Name"
//                 className="form-control"
//                 value={formData.firstName}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//             <div className="col-12 px-0 col-md-6 pr-md-0 pl-md-3">
//               <input
//                 type="text"
//                 name="lastName"
//                 placeholder="Last Name"
//                 className="form-control"
//                 value={formData.lastName}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col px-0">
//               <label htmlFor="shortbio-mentor">Short Bio <span>*</span></label>
//               <input
//                 type="text"
//                 name="shortBio"
//                 className="form-control"
//                 value={formData.shortBio}
//                 onChange={handleChange}
//                 required
//                 minLength="30"
//                 maxLength="80"
//               />
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="dob-mentor">Date of Birth <span>*</span></label>
//               <input
//                 type="date"
//                 name="dob"
//                 className="form-control"
//                 value={formData.dob}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-12 px-0 col-md-6 pr-md-0 pl-md-3">
//               <label htmlFor="gender-group-mentor" className="mb-2">Gender <span>*</span></label>
//               <div className="d-flex justify-content-around" id="gender-group-mentor">
//                 <div className="custom-control custom-radio custom-control-inline">
//                   <input
//                     type="radio"
//                     className="custom-control-input"
//                     name="gender"
//                     id="male-mentor"
//                     value="male"
//                     onChange={handleChange}
//                   />
//                   <label className="custom-control-label" htmlFor="male-mentor">Male</label>
//                 </div>
//                 <div className="custom-control custom-radio custom-control-inline">
//                   <input
//                     type="radio"
//                     className="custom-control-input"
//                     name="gender"
//                     id="female-mentor"
//                     value="female"
//                     onChange={handleChange}
//                   />
//                   <label className="custom-control-label" htmlFor="female-mentor">Female</label>
//                 </div>
//                 <div className="custom-control custom-radio custom-control-inline">
//                   <input
//                     type="radio"
//                     className="custom-control-input"
//                     name="gender"
//                     id="others-mentor"
//                     value="others"
//                     onChange={handleChange}
//                   />
//                   <label className="custom-control-label" htmlFor="others-mentor">Others</label>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="email-mentor">Email <span>*</span></label>
//               <input
//                 type="email"
//                 name="email"
//                 className="form-control"
//                 id="email-mentor"
//                 value={formData.email}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-12 px-0 mb-4 col-md-6 pr-md-0 pl-md-3">
//               <label htmlFor="contact-mentor">Contact <span>*</span></label>
//               <input
//                 type="tel"
//                 name="contact"
//                 className="form-control"
//                 id="contact-mentor"
//                 value={formData.contact}
//                 onChange={handleChange}
//                 required
//               />
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="username-mentor">Username <span>*</span></label>
//               <input
//                 type="text"
//                 name="username"
//                 className="form-control"
//                 id="username-mentor"
//                 value={formData.username}
//                 onChange={handleChange}
//                 required
//               />
//             </div>

//             <div className="col-12 px-0 mb-4 col-md-6 pr-md-0 pl-md-3">
//               <label htmlFor="password-mentor">Password <span>*</span></label>
//               <input
//                 type={showPassword ? "text" : "password"}
//                 name="password"
//                 className="form-control"
//                 id="password-mentor"
//                 value={formData.password}
//                 onChange={handleChange}
//                 required
//               />
//               <button type="button" className="btn btn-link" onClick={() => setShowPassword(!showPassword)}>
//                 {showPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <div className="col-12 px-0 mb-4 col-md-6 pl-md-0 pr-md-3 mb-md-0">
//               <label htmlFor="confirmPassword-mentor">Confirm Password <span>*</span></label>
//               <input
//                 type={showConfirmPassword ? "text" : "password"}
//                 name="confirmPassword"
//                 className="form-control"
//                 id="confirmPassword-mentor"
//                 value={formData.confirmPassword}
//                 onChange={handleChange}
//                 required
//               />
//               <button type="button" className="btn btn-link" onClick={() => setShowConfirmPassword(!showConfirmPassword)}>
//                 {showConfirmPassword ? "Hide" : "Show"}
//               </button>
//             </div>
//           </div>

//           <div className="row w-75 mb-4">
//             <button type="submit" className="btn btn-primary">Sign Up</button>
//           </div>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SignUp;


import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { useNavigate } from 'react-router-dom';
const firebaseConfig = {
  apiKey: "AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI",
  authDomain: "mentor-connect-58496.firebaseapp.com",
  projectId: "mentor-connect-58496",
  storageBucket: "mentor-connect-58496.appspot.com",
  messagingSenderId: "301000759950",
  appId: "1:301000759950:web:7ea9acec9b497b8b29c7df",
  measurementId: "G-5ZY9K7PVC7"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const SignUp = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    shortBio: '',
    dob: '',
    gender: '',
    email: '',
    contact: '',
    username: '',
    password: '',
    confirmPassword: '',
  });

  const [profileImage, setProfileImage] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfileImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClearImage = () => {
    setProfileImage(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { password, confirmPassword, firstName, email } = formData;
  
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
  
    if (firstName && email) {
      try {
        await addDoc(collection(db, "users"), {
          ...formData,
          profileImage,
        });
        alert('Form submitted successfully!');
        setFormData({
          firstName: '',
          lastName: '',
          shortBio: '',
          dob: '',
          gender: '',
          email: '',
          contact: '',
          username: '',
          password: '',
          confirmPassword: '',
        });
        setProfileImage(null);
        navigate('/homepage');
      } catch (e) {
        console.error("Error adding document: ", e.message); // Improved error logging
        setError(`Error submitting the form: ${e.message}`); // Display specific error
      }
    } else {
      setError('Please fill in all required fields.');
    }
  };
  

  return (
    <div className="container-fluid">
      <form onSubmit={handleSubmit} noValidate>
        <div style={{
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          padding: '20px',
          boxShadow: '0 0 10px rgba(0, 0, 0, 0.1)',
        }}>
          <div className="row mb-4 d-flex justify-content-center align-items-center">
            <h2 style={{ color: 'black', fontWeight: 'bold' }}>Signup as Mentor</h2>
          </div>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="row mb-4">
            <div className="col-12 d-flex justify-content-center mb-3">
              <img
                src={profileImage || 'https://via.placeholder.com/150'}
                alt="Profile"
                style={{
                  borderRadius: '50%',
                  width: '150px',
                  height: '150px',
                  objectFit: 'cover',
                  backgroundColor: 'white',
                  border: '5px solid white',
                  boxShadow: '0px 0px 5px rgba(0, 0, 0, 0.1)',
                }}
              />
            </div>

            <div className="col-12">
              <div className="input-group mb-3">
                <input
                  type="file"
                  className="form-control"
                  id="upload-mentor"
                  onChange={handleImageUpload}
                />
                <button
                  className="btn btn-danger"
                  type="button"
                  onClick={handleClearImage}
                  style={{ marginLeft: '10px' }}
                >
                  Clear
                </button>
              </div>
            </div>
          </div>

          <div className="row mb-4">
            <label>Name <span>*</span></label>
          </div>

          <div className="row mb-4">
            <div className="col-12 col-md-6 mb-2">
              <input
                type="text"
                name="firstName"
                placeholder="First Name"
                className="form-control"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-12 col-md-6 mb-2">
              <input
                type="text"
                name="lastName"
                placeholder="Last Name"
                className="form-control"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-12">
              <label>Short Bio <span>*</span></label>
              <input
                type="text"
                name="shortBio"
                className="form-control"
                value={formData.shortBio}
                onChange={handleChange}
                required
                minLength="30"
                maxLength="80"
              />
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-12 col-md-6 mb-2">
              <label>Date of Birth <span>*</span></label>
              <input
                type="date"
                name="dob"
                className="form-control"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12 col-md-6 mb-2">
              <label className="mb-2">Gender <span>*</span></label>
              <div className="d-flex justify-content-around">
                <div className="custom-control custom-radio">
                  <input
                    type="radio"
                    className="custom-control-input"
                    name="gender"
                    id="male-mentor"
                    value="male"
                    onChange={handleChange}
                  />
                  <label className="custom-control-label" htmlFor="male-mentor">Male</label>
                </div>
                <div className="custom-control custom-radio">
                  <input
                    type="radio"
                    className="custom-control-input"
                    name="gender"
                    id="female-mentor"
                    value="female"
                    onChange={handleChange}
                  />
                  <label className="custom-control-label" htmlFor="female-mentor">Female</label>
                </div>
                <div className="custom-control custom-radio">
                  <input
                    type="radio"
                    className="custom-control-input"
                    name="gender"
                    id="others-mentor"
                    value="others"
                    onChange={handleChange}
                  />
                  <label className="custom-control-label" htmlFor="others-mentor">Others</label>
                </div>
              </div>
            </div>
          </div>

          <div className="row mb-4">
            <div className="col-12 col-md-6 mb-2">
              <label>Email <span>*</span></label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-12 col-md-6 mb-2">
              <label>Contact <span>*</span></label>
              <input
                type="tel"
                name="contact"
                className="form-control"
                value={formData.contact}
                onChange={handleChange}
                required
              />
            </div>
          </div>
          <div className="row mb-4">
  <div className="col-12 mb-2">
    <label>Username <span>*</span></label>
    <input
      type="text"
      name="username"
      className="form-control"
      value={formData.username}
      onChange={handleChange}
      required
    />
  </div>
</div>

<div className="row mb-4">
  <div className="col-12 col-md-6 mb-2">
    <label>Password <span>*</span></label>
    <div className="input-group">
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        className="form-control"
        value={formData.password}
        onChange={handleChange}
        required
      />
      <button
        type="button"
        className="btn btn-outline-secondary"
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? 'Hide' : 'Show'}
      </button>
    </div>
  </div>

  <div className="col-12 col-md-6 mb-2">
    <label>Confirm Password <span>*</span></label>
    <div className="input-group">
      <input
        type={showConfirmPassword ? "text" : "password"}
        name="confirmPassword"
        className="form-control"
        value={formData.confirmPassword}
        onChange={handleChange}
        required
      />
      <button
        type="button"
        className="btn btn-outline-secondary"
        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
      >
        {showConfirmPassword ? 'Hide' : 'Show'}
      </button>
    </div>
  </div>
</div>


          <div className="row mb-4">
            <div className="col-12">
              <button type="submit" className="btn btn-primary btn-block">
                Sign Up
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default SignUp;
