// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, addDoc } from "firebase/firestore";
// import { Tooltip, OverlayTrigger } from 'react-bootstrap';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';
// import { getStorage, ref, uploadString, getDownloadURL } from "firebase/storage";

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
// const storage = getStorage(app);

// const SignupForm = () => {
//   const [image, setImage] = useState('profile.png');
//   const [passwordType, setPasswordType] = useState('password');
//   const [confirmPasswordType, setConfirmPasswordType] = useState('password');
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     dob: '',
//     gender: '',
//     email: '',
//     contact: '',
//     username: '',
//     password: '',
//     confirmPassword: '',
//   });
//   const [error, setError] = useState('');

//   const handleImageChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const reader = new FileReader();
//       reader.onload = (event) => setImage(event.target.result);
//       reader.readAsDataURL(e.target.files[0]);
//     }
//   };

//   const handleReset = () => {
//     setImage('profile.png');
//     setFormData({
//       firstName: '',
//       lastName: '',
//       dob: '',
//       gender: '',
//       email: '',
//       contact: '',
//       username: '',
//       password: '',
//       confirmPassword: '',
//     });
//     setError('');
//   };

//   const togglePasswordVisibility = (typeSetter, currentType) => {
//     typeSetter(currentType === 'password' ? 'text' : 'password');
//   };

//   const renderTooltip = (props) => (
//     <Tooltip {...props}>This is temporary</Tooltip>
//   );

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log('Form submit initiated');
//     const { password, confirmPassword, firstName, email } = formData;
  
//     const trimmedPassword = password.trim();
//     const trimmedConfirmPassword = confirmPassword.trim();
  
//     if (trimmedPassword !== trimmedConfirmPassword) {
//       setError("Passwords do not match.");
//       console.log('Passwords do not match.');
//       return;
//     }
  
//     if (!firstName || !email) {
//       setError('Please fill in all required fields.');
//       console.log('Required fields missing.');
//       return;
//     }
  
//     try {
//       let profileImageUrl = '';
  
//       // Upload the image to Firebase Storage if it's not the default one
//       if (image !== 'profile.png') {
//         const storageRef = ref(storage, `profileImages/${formData.username}`);
//         console.log('Uploading image...');
//         await uploadString(storageRef, image, 'data_url');
//         profileImageUrl = await getDownloadURL(storageRef);
//         console.log('Image uploaded. URL:', profileImageUrl);
//       }
  
//       // Store the form data along with the image URL in Firestore
//       console.log('Adding document to Firestore...');
//       await addDoc(collection(db, "mentees"), {
//         ...formData,
//         password: trimmedPassword,
//         profileImage: profileImageUrl || 'profile.png',
//       });
  
//       alert('Form submitted successfully!');
//       handleReset();
//     } catch (e) {
//       console.error("Error adding document: ", e);
//       setError(`Error submitting the form: ${e.message}`);
//     }
//   };
  

//   return (
//     <div style={{ maxWidth: '800px', margin: 'auto', padding: '20px' }}>
//       <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
//         <div
//           style={{
//             background: 'linear-gradient(7deg, rgba(53, 91, 192, 1) 0%, rgba(44, 130, 186, 1) 33%, rgba(44, 130, 186, 1) 67%, rgba(53, 91, 192, 1) 100%)',
//             borderRadius: '10px',
//             padding: '20px',
//             margin: '20px 0',
//             display: 'flex',
//             flexDirection: 'column',
//             alignItems: 'center',
//           }}
//         >
//           <h2 style={{ fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
//             Signup as Mentee
//           </h2>

//           {error && <div className="alert alert-danger">{error}</div>}

//           <div style={{ marginBottom: '20px', textAlign: 'center' }}>
//             <img
//               src={image}
//               alt="Profile"
//               style={{
//                 width: '100px',
//                 height: '100px',
//                 borderRadius: '50%',
//                 border: '5px solid white',
//                 background: '#fff',
//               }}
//             />
//             <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}>
//               <input type="file" onChange={handleImageChange} style={{ marginRight: '10px' }} />
//               <button
//                 type="button"
//                 onClick={() => setImage('profile.png')}
//                 style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px' }}
//               >
//                 Clear
//               </button>
//             </div>
//           </div>

//           <div style={{ width: '100%', marginBottom: '10px' }}>
//             <label>Name <span>*</span></label>
//             <div style={{ display: 'flex', gap: '10px' }}>
//               <input type="text" name="firstName" placeholder="First Name" style={{ flex: 1, padding: '10px' }} value={formData.firstName} onChange={handleChange} required />
//               <input type="text" name="lastName" placeholder="Last Name" style={{ flex: 1, padding: '10px' }} value={formData.lastName} onChange={handleChange} required />
//             </div>
//           </div>

//           <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
//             <div style={{ flex: 1 }}>
//               <label>Date of Birth <span>*</span></label>
//               <input type="date" name="dob" style={{ width: '100%', padding: '10px' }} value={formData.dob} onChange={handleChange} required />
//             </div>
//             <div style={{ flex: 1 }}>
//               <label>Gender <span>*</span></label>
//               <div style={{ display: 'flex', justifyContent: 'space-around' }}>
//                 {['Male', 'Female', 'Others'].map((gender) => (
//                   <div key={gender} style={{ display: 'flex', alignItems: 'center' }}>
//                     <input type="radio" name="gender" value={gender} onChange={handleChange} required />
//                     <label style={{ marginLeft: '5px' }}>{gender}</label>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
//             <div style={{ flex: 1 }}>
//               <label>Email <span>*</span></label>
//               <input type="email" name="email" placeholder="abc123@example.com" style={{ width: '100%', padding: '10px' }} value={formData.email} onChange={handleChange} required />
//             </div>
//             <div style={{ flex: 1 }}>
//               <label>Contact No. <span>*</span></label>
//               <input type="tel" name="contact" placeholder="+91 1234567890" pattern="[0-9]{10}" style={{ width: '100%', padding: '10px' }} value={formData.contact} onChange={handleChange} required />
//             </div>
//           </div>

//           <OverlayTrigger placement="right" overlay={renderTooltip}>
//             <div style={{ width: '100%', marginBottom: '10px' }}>
//               <label>
//                 Username <span>*</span> <i className="fas fa-info-circle"></i>
//               </label>
//               <input type="text" name="username" style={{ width: '100%', padding:              '10px' }} value={formData.username} onChange={handleChange} required />
//             </div>
//           </OverlayTrigger>

//           <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
//             {[{ label: 'Password', type: passwordType, setter: setPasswordType }, { label: 'Confirm Password', type: confirmPasswordType, setter: setConfirmPasswordType }].map(({ label, type, setter }) => (
//               <div key={label} style={{ flex: 1 }}>
//                 <label>{label} <span>*</span></label>
//                 <div style={{ position: 'relative' }}>
//                   <input type={type} name={label === 'Password' ? 'password' : 'confirmPassword'} style={{ width: '100%', padding: '10px' }} value={formData[label === 'Password' ? 'password' : 'confirmPassword']} onChange={handleChange} required />
//                   <button type="button" onClick={() => togglePasswordVisibility(setter, type)} style={{ position: 'absolute', right: '10px', top: '10%', background: 'none', border: 'none', cursor: 'pointer' }}>
//                     {type === 'password' ? <FaEye /> : <FaEyeSlash />}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>

//           <button type="submit" style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '10px 20px' }}>
//             Signup
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SignupForm;
// import React, { useState } from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, addDoc } from "firebase/firestore";
// import { Tooltip, OverlayTrigger } from 'react-bootstrap';
// import { FaEye, FaEyeSlash } from 'react-icons/fa';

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

// const SignupForm = () => {
//   const [image, setImage] = useState('profile.png');
//   const [passwordType, setPasswordType] = useState('password');
//   const [confirmPasswordType, setConfirmPasswordType] = useState('password');
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     dob: '',
//     gender: '',
//     email: '',
//     contact: '',
//     username: '',
//     password: '',
//     confirmPassword: '',
//   });
//   const [error, setError] = useState('');

//   const handleImageChange = (e) => {
//     if (e.target.files && e.target.files[0]) {
//       const reader = new FileReader();
//       reader.onload = (event) => setImage(event.target.result);
//       reader.readAsDataURL(e.target.files[0]);
//     }
//   };

//   const handleReset = () => {
//     setImage('profile.png');
//     setFormData({
//       firstName: '',
//       lastName: '',
//       dob: '',
//       gender: '',
//       email: '',
//       contact: '',
//       username: '',
//       password: '',
//       confirmPassword: '',
//     });
//     setError('');
//   };

//   const togglePasswordVisibility = (typeSetter, currentType) => {
//     typeSetter(currentType === 'password' ? 'text' : 'password');
//   };

//   const renderTooltip = (props) => (
//     <Tooltip {...props}>This is temporary</Tooltip>
//   );

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({
//       ...formData,
//       [name]: value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const { password, confirmPassword, firstName, email } = formData;

//     // Trim the passwords to remove any extra spaces
//     const trimmedPassword = password.trim();
//     const trimmedConfirmPassword = confirmPassword.trim();

//     // Check if passwords match
//     if (trimmedPassword !== trimmedConfirmPassword) {
//       setError("Passwords do not match.");
//       return;
//     }

//     // Check if all required fields are filled
//     if (!firstName || !email) {
//       setError('Please fill in all required fields.');
//       return;
//     }

//     try {
//       // Add a new document with a generated ID in the "mentees" collection
//       await addDoc(collection(db, "mentees"), {
//         ...formData,
//         password: trimmedPassword,  // Store the trimmed password
//         profileImage: image,
//       });
//       alert('Form submitted successfully!');
//       handleReset();
//     } catch (e) {
//       console.error("Error adding document: ", e);
//       setError('Error submitting the form. Please try again.');
//     }
//   };

//   return (
//     <div style={{ maxWidth: '800px', margin: 'auto', padding: '20px' }}>
//       <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
//         <div
          // style={{
          //   background: 'linear-gradient(7deg, rgba(53, 91, 192, 1) 0%, rgba(44, 130, 186, 1) 33%, rgba(44, 130, 186, 1) 67%, rgba(53, 91, 192, 1) 100%)',
          //   borderRadius: '10px',
          //   padding: '20px',
          //   margin: '20px 0',
          //   display: 'flex',
          //   flexDirection: 'column',
          //   alignItems: 'center',
          // }}
//         >
//           <h2 style={{ fontWeight: 'bold', marginBottom: '20px', color: '#333' }}>
//             Signup as Mentee
//           </h2>

//           {error && <div className="alert alert-danger">{error}</div>}

//           <div style={{ marginBottom: '20px', textAlign: 'center' }}>
//             <img
//               src={image}
//               alt="Profile"
//               style={{
//                 width: '100px',
//                 height: '100px',
//                 borderRadius: '50%',
//                 border: '5px solid white',
//                 background: '#fff',
//               }}
//             />
//             <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'center' }}>
//               <input type="file" onChange={handleImageChange} style={{ marginRight: '10px' }} />
//               <button
//                 type="button"
//                 onClick={() => setImage('profile.png')}
//                 style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px' }}
//               >
//                 Clear
//               </button>
//             </div>
//           </div>

//           <div style={{ width: '100%', marginBottom: '10px' }}>
//             <label>Name <span>*</span></label>
//             <div style={{ display: 'flex', gap: '10px' }}>
//               <input type="text" name="firstName" placeholder="First Name" style={{ flex: 1, padding: '10px' }} value={formData.firstName} onChange={handleChange} required />
//               <input type="text" name="lastName" placeholder="Last Name" style={{ flex: 1, padding: '10px' }} value={formData.lastName} onChange={handleChange} required />
//             </div>
//           </div>

//           <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
//             <div style={{ flex: 1 }}>
//               <label>Date of Birth <span>*</span></label>
//               <input type="date" name="dob" style={{ width: '100%', padding: '10px' }} value={formData.dob} onChange={handleChange} required />
//             </div>
//             <div style={{ flex: 1 }}>
//               <label>Gender <span>*</span></label>
//               <div style={{ display: 'flex', justifyContent: 'space-around' }}>
//                 {['Male', 'Female', 'Others'].map((gender) => (
//                   <div key={gender} style={{ display: 'flex', alignItems: 'center' }}>
//                     <input type="radio" name="gender" value={gender} onChange={handleChange} required />
//                     <label style={{ marginLeft: '5px' }}>{gender}</label>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
//             <div style={{ flex: 1 }}>
//               <label>Email <span>*</span></label>
//               <input type="email" name="email" placeholder="abc123@example.com" style={{ width: '100%', padding: '10px' }} value={formData.email} onChange={handleChange} required />
//             </div>
//             <div style={{ flex: 1 }}>
//               <label>Contact No. <span>*</span></label>
//               <input type="tel" name="contact" placeholder="+91 1234567890" pattern="[0-9]{10}" style={{ width: '100%', padding: '10px' }} value={formData.contact} onChange={handleChange} required />
//             </div>
//           </div>

//           <OverlayTrigger placement="right" overlay={renderTooltip}>
//             <div style={{ width: '100%', marginBottom: '10px' }}>
//               <label>
//                 Username <span>*</span> <i className="fas fa-info-circle"></i>
//               </label>
//               <input type="text" name="username" style={{ width: '100%', padding: '10px' }} value={formData.username} onChange={handleChange} required />
//             </div>
//           </OverlayTrigger>

//           <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
//             {[{ label: 'Password', type: passwordType, setter: setPasswordType }, { label: 'Confirm Password', type: confirmPasswordType, setter: setConfirmPasswordType }].map(({ label, type, setter }) => (
//               <div key={label} style={{ flex: 1 }}>
//                 <label>{label} <span>*</span></label>
//                 <div style={{ position: 'relative' }}>
//                   <input type={type} name={label === 'Password' ? 'password' : 'confirmPassword'} style={{ width: '100%', padding: '10px' }} value={formData[label === 'Password' ? 'password' : 'confirmPassword']} onChange={handleChange} required />
//                   <button type="button" onClick={() => togglePasswordVisibility(setter, type)} style={{ position: 'absolute', right: '10px', top: '10%', background: 'none', border: 'none', cursor: 'pointer' }}>
//   {type === 'password' ? <FaEye /> : <FaEyeSlash />}
// </button>

//                 </div>
//               </div>
//             ))}
//           </div>

//           <button type="submit" style={{ backgroundColor: '#007bff', color: 'white', border: 'none', padding: '10px 20px' }}>Signup</button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default SignupForm;

import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { Tooltip, OverlayTrigger } from 'react-bootstrap';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom'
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

const SignupForm = () => {
  const [image, setImage] = useState('profile.png');
  const [passwordType, setPasswordType] = useState('password');
  const [confirmPasswordType, setConfirmPasswordType] = useState('password');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    gender: '',
    email: '',
    contact: '',
    username: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [isMentorRegistration, setIsMentorRegistration] = useState(false);

  const handleMentorQuestion = () => {
    setIsMentorRegistration(true);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    // Handle mentee signup logic here
    alert('Mentee Signup Successful!');
  };

  const handleMentorSignup = () => {
    navigate('/msignup');
  };
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => setImage(event.target.result);
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleReset = () => {
    setImage('profile.png');
    setFormData({
      firstName: '',
      lastName: '',
      dob: '',
      gender: '',
      email: '',
      contact: '',
      username: '',
      password: '',
      confirmPassword: '',
    });
    setError('');
  };

  const togglePasswordVisibility = (setter, type) => {
    setter(type === 'password' ? 'text' : 'password');
  };

  const renderTooltip = (props) => (
    <Tooltip {...props}>This is temporary</Tooltip>
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { password, confirmPassword, firstName, email } = formData;

    if (password.trim() !== confirmPassword.trim()) {
      setError('Passwords do not match.');
      return;
    }

    if (!firstName || !email) {
      setError('Please fill in all required fields.');
      return;
    }

    try {
      await addDoc(collection(db, 'mentees'), {
        ...formData,
        password: password.trim(),
        profileImage: image,
      });
      alert('Form submitted successfully!');
      handleReset();
      navigate('/homepage');
    } catch (e) {
      console.error('Error adding document: ', e);
      setError('Error submitting the form. Please try again.');
    }
  };

  return (
    <div style={{
      // display: 'flex',
     backgroundColor: '#f0f0f5'
    }}>
    <div 
  className="container" 
  style={{
    // display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    // marginTop: '12px'  // Removes any default margin above
  }}
  
>


      <form onSubmit={handleSubmit} onReset={handleReset} noValidate>
        <div className="card p-4 shadow-lg"
                  style={{
                    background: 'linear-gradient(7deg, rgba(53, 91, 192, 1) 0%, rgba(44, 130, 186, 1) 33%, rgba(44, 130, 186, 1) 67%, rgba(53, 91, 192, 1) 100%)',
                    // borderRadius: '10px',
                    // padding: '20px',
                    // margin: '20px 0',
                    // display: 'flex',
                    // flexDirection: 'column',
                    // alignItems: 'center',
                  }}>
          <h2 className="text-center mb-4">Signup as Mentee</h2>

          {error && <div className="alert alert-danger">{error}</div>}

          <div className="text-center mb-4">
            <img
              src={image}
              alt="Profile"
              className="rounded-circle border"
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
            <div className="mt-3">
              <input type="file" onChange={handleImageChange} />
              <button
                type="button"
                className="btn btn-danger btn-sm ms-2"
                onClick={() => setImage('profile.png')}
              >
                Clear
              </button>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                className="form-control"
                value={formData.firstName}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label>Last Name *</label>
              <input
                type="text"
                name="lastName"
                className="form-control"
                value={formData.lastName}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label>Date of Birth *</label>
              <input
                type="date"
                name="dob"
                className="form-control"
                value={formData.dob}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label>Gender *</label>
              <div className="d-flex justify-content-around">
                {['Male', 'Female', 'Others'].map((gender) => (
                  <div key={gender}>
                    <input
                      type="radio"
                      name="gender"
                      value={gender}
                      onChange={handleChange}
                      required
                    />
                    <label className="ms-2">{gender}</label>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <label>Email *</label>
              <input
                type="email"
                name="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6">
              <label>Contact No. *</label>
              <input
                type="tel"
                name="contact"
                className="form-control"
                pattern="[0-9]{10}"
                value={formData.contact}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <OverlayTrigger placement="right" overlay={renderTooltip}>
            <div className="mb-3">
              <label>Username *</label>
              <input
                type="text"
                name="username"
                className="form-control"
                value={formData.username}
                onChange={handleChange}
                required
              />
            </div>
          </OverlayTrigger>

          <div className="row mb-3">
            {[{ label: 'Password', type: passwordType, setter: setPasswordType },
              { label: 'Confirm Password', type: confirmPasswordType, setter: setConfirmPasswordType }]
              .map(({ label, type, setter }) => (
                <div className="col-md-6" key={label}>
                  <label>{label} *</label>
                  <div className="input-group">
                    <input
                      type={type}
                      name={label === 'Password' ? 'password' : 'confirmPassword'}
                      className="form-control"
                      value={formData[label === 'Password' ? 'password' : 'confirmPassword']}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      onClick={() => togglePasswordVisibility(setter, type)}
                    >
                      {type === 'password' ? <FaEye /> : <FaEyeSlash />}
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {isMentorRegistration ? (
            <>
              <p className="text-center mt-3">Registering as a mentor?</p>
              <button
                type="button"
                className="btn btn-primary w-100"
                onClick={handleMentorSignup}
              >
                Yes, Register as Mentor
              </button>
              <button
                type="button"
                className="btn btn-secondary w-100 mt-2"
                onClick={() => setIsMentorRegistration(false)}
              >
                No, Continue as Mentee
              </button>
            </>
          ) : (
            <>
              <button type="submit" className="btn btn-primary w-100">Signup</button>
              <button
                type="button"
                className="btn btn-link w-100 mt-3"
                onClick={handleMentorQuestion}
                style={{ color: 'black' }}
              >
                Register as Mentor
              </button>
            </>
          )}
        </div>
      </form>
    </div>
    </div>
  );
};

export default SignupForm;
