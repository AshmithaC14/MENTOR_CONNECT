// import React, { useState, useEffect } from 'react';
// import { initializeApp } from "firebase/app";
// import { getFirestore, collection, addDoc, onSnapshot } from 'firebase/firestore';
// import 'bootstrap/dist/css/bootstrap.min.css';

// // Firebase configuration
// const firebaseConfig = {
//   apiKey: "AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI",
//   authDomain: "mentor-connect-58496.firebaseapp.com",
//   projectId: "mentor-connect-58496",
//   storageBucket: "mentor-connect-58496.appspot.com",
//   messagingSenderId: "301000759950",
//   appId: "1:301000759950:web:7ea9acec9b497b8b29c7df",
//   measurementId: "G-5ZY9K7PVC7"
// };

// // Initialize Firebase app and Firestore
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// const MenteeRequest = () => {
//   const [requests, setRequests] = useState([]);
//   const [token, setToken] = useState('');
//   const [mentorName, setMentorName] = useState('');
//   const [mentorEmail, setMentorEmail] = useState('');
//   const [course, setCourse] = useState('');
//   const [session, setSession] = useState('');
//   const [dateTime, setDateTime] = useState('');
//   const [duration, setDuration] = useState('1'); 

//   const mentorList = [
//     { name: 'John Doe', email: 'john@example.com' },
//     { name: 'Jane Smith', email: 'jane@example.com' },
//     { name: 'Prakash', email: 'prakash@example.com' },
//     { name: 'Divya', email: 'divya@example.com' },
//   ];

//   useEffect(() => {
//     const unsubscribe = onSnapshot(collection(db, 'request'), (snapshot) => {
//       setRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const newRequest = {
//       token,
//       mentor: { name: mentorName, email: mentorEmail },
//       course,
//       session,
//       dateTime: new Date(dateTime).toLocaleString('en-GB', { timeZone: 'UTC' }), 
//       duration,
//       status: 'Pending',
//     };

//     await addDoc(collection(db, 'request'), newRequest);
//     // Reset form fields
//     setToken('');
//     setMentorName('');
//     setMentorEmail('');
//     setCourse('');
//     setSession('');
//     setDateTime('');
//     setDuration('1');
//   };

//   const handlePayNow = async (requestId) => {
//     console.log('Processing payment for request ID:', requestId);
//   };

//   return (
//     <div className="container my-3">
//       <h2 className="text-center">Mentorship Platform</h2> 
//       <div className="card shadow-sm my-3">
//         <div className="card-header text-center"><h5>Submit a Request</h5></div> 
//         <div className="card-body">
//           <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
//             <div className="form-row">
//               <div className="col-md-12 mb-3">
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Mentee"
//                   value={token}
//                   onChange={(e) => setToken(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="col-md-12 mb-3">
//                 <select
//                   className="form-control"
//                   onChange={(e) => {
//                     const selectedMentor = mentorList.find(mentor => mentor.name === e.target.value);
//                     setMentorName(selectedMentor.name);
//                     setMentorEmail(selectedMentor.email);
//                   }}
//                   required
//                 >
//                   <option value="">Select Mentor</option>
//                   {mentorList.map(mentor => (
//                     <option key={mentor.email} value={mentor.name}>{mentor.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div className="col-md-12 mb-3">
//                 <input
//                   type="text"
//                   className="form-control"
//                   placeholder="Course"
//                   value={course}
//                   onChange={(e) => setCourse(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="col-md-12 mb-3">
//                 <select
//                   className="form-control"
//                   value={session}
//                   onChange={(e) => setSession(e.target.value)}
//                   required
//                 >
//                   <option value="">Select Session</option>
//                   <option value="Morning">Morning</option>
//                   <option value="Afternoon">Afternoon</option>
//                 </select>
//               </div>
//               <div className="col-md-12 mb-3">
//                 <input
//                   type="datetime-local"
//                   className="form-control"
//                   value={dateTime}
//                   onChange={(e) => setDateTime(e.target.value)}
//                   required
//                 />
//               </div>
//               <div className="col-md-12 mb-3">
//                 <select
//                   className="form-control"
//                   value={duration}
//                   onChange={(e) => setDuration(e.target.value)}
//                   required
//                 >
//                   <option value="1">1 hour</option>
//                   <option value="2">2 hours</option>
//                   <option value="3">3 hours</option>
//                 </select>
//               </div>
//               <div className="col-md-12 mb-3">
//                 <button type="submit" className="btn btn-primary">Submit Request</button>
//               </div>
//             </div>
//           </form>
//         </div>
//       </div>

//       <div className="card shadow-sm my-3">
//         <div className="card-header"><h5>Request Details</h5></div>
//         <div className="card-body">
//           <table className="table table-striped">
//             <thead>
//               <tr>
//                 <th>Mentee</th>
//                 <th>Mentor</th>
//                 <th>Status</th>
//                 <th>Date/Time</th>
//                 <th>Duration</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {requests.map(request => (
//                 <tr key={request.id}>
//                   <td>{request.token}</td>
//                   <td>{request.mentor ? `${request.mentor.name} (${request.mentor.email})` : 'Unknown Mentor'}</td>
//                   <td>{request.status}</td>
//                   <td>{request.dateTime}</td>
//                   <td>{request.duration} hour(s)</td>
//                   <td>
//                     {request.status === 'Accepted' && (
//                       <button className="btn btn-success" onClick={() => handlePayNow(request.id)}>Pay Now</button>
//                     )}
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MenteeRequest;
import React, { useState, useEffect } from 'react';
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc, onSnapshot } from 'firebase/firestore';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link as RouterLink } from 'react-router-dom';
import { Button } from '@mui/material';

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCJU-LGsFEry3u4yDk4la8zXSF3kvNoVFI",
  authDomain: "mentor-connect-58496.firebaseapp.com",
  projectId: "mentor-connect-58496",
  storageBucket: "mentor-connect-58496.appspot.com",
  messagingSenderId: "301000759950",
  appId: "1:301000759950:web:7ea9acec9b497b8b29c7df",
  measurementId: "G-5ZY9K7PVC7"
};

// Initialize Firebase app and Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const MenteeRequest = () => {
  const [requests, setRequests] = useState([]);
  const [token, setToken] = useState('');
  const [mentorName, setMentorName] = useState('');
  const [mentorEmail, setMentorEmail] = useState('');
  const [course, setCourse] = useState('');
  const [session, setSession] = useState('');
  const [dateTime, setDateTime] = useState('');
  const [duration, setDuration] = useState('1'); 

  const mentorList = [
    { name: 'John Doe', email: 'john@example.com' },
    { name: 'Jane Smith', email: 'jane@example.com' },
    { name: 'Prakash', email: 'prakash@example.com' },
    { name: 'Divya', email: 'divya@example.com' },
  ];

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'request'), (snapshot) => {
      setRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newRequest = {
      token,
      mentor: { name: mentorName, email: mentorEmail },
      course,
      session,
      dateTime: new Date(dateTime).toLocaleString('en-GB', { timeZone: 'UTC' }), 
      duration,
      status: 'Pending',
    };

    await addDoc(collection(db, 'request'), newRequest);
    // Reset form fields
    setToken('');
    setMentorName('');
    setMentorEmail('');
    setCourse('');
    setSession('');
    setDateTime('');
    setDuration('1');
  };

  const handlePayNow = async (requestId) => {
    console.log('Processing payment for request ID:', requestId);
  };

  return (
    <div className="container my-3">
      <h2 className="text-center">Mentorship Platform</h2> 
      <div className="card shadow-sm my-3">
        <div className="card-header text-center"><h5>Submit a Request</h5></div> 
        <div className="card-body">
          <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
            <div className="form-row">
              <div className="col-md-12 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Mentee"
                  value={token}
                  onChange={(e) => setToken(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-12 mb-3">
                <select
                  className="form-control"
                  onChange={(e) => {
                    const selectedMentor = mentorList.find(mentor => mentor.name === e.target.value);
                    setMentorName(selectedMentor.name);
                    setMentorEmail(selectedMentor.email);
                  }}
                  required
                >
                  <option value="">Select Mentor</option>
                  {mentorList.map(mentor => (
                    <option key={mentor.email} value={mentor.name}>{mentor.name}</option>
                  ))}
                </select>
              </div>
              <div className="col-md-12 mb-3">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Course"
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-12 mb-3">
                <select
                  className="form-control"
                  value={session}
                  onChange={(e) => setSession(e.target.value)}
                  required
                >
                  <option value="">Select Session</option>
                  <option value="Morning">Morning</option>
                  <option value="Afternoon">Afternoon</option>
                </select>
              </div>
              <div className="col-md-12 mb-3">
                <input
                  type="datetime-local"
                  className="form-control"
                  value={dateTime}
                  onChange={(e) => setDateTime(e.target.value)}
                  required
                />
              </div>
              <div className="col-md-12 mb-3">
                <select
                  className="form-control"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                >
                  <option value="1">1 hour</option>
                  <option value="2">2 hours</option>
                  <option value="3">3 hours</option>
                </select>
              </div>
              <div className="col-md-12 mb-3">
                <button type="submit" className="btn btn-primary">Submit Request</button>
              </div>
            </div>
          </form>
        </div>
      </div>

      <div className="card shadow-sm my-3">
        <div className="card-header"><h5>Request Details</h5></div>
        <div className="card-body">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Mentee</th>
                <th>Mentor</th>
                <th>Status</th>
                <th>Date/Time</th>
                <th>Duration</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map(request => (
                <tr key={request.id}>
                  <td>{request.token}</td>
                  <td>{request.mentor ? `${request.mentor.name} (${request.mentor.email})` : 'Unknown Mentor'}</td>
                  <td>{request.status}</td>
                  <td>{request.dateTime}</td>
                  <td>{request.duration} hour(s)</td>
                  {/* <td>
                    <button component={RouterLink} to="meet" className="btn btn-link">Link</button>
                  </td> */}
                  <td>
                    <Button component={RouterLink} to="/video-call/:roomName" className="btn btn-link">
                      Link
                    </Button>
                  </td>

                  <td>
                    {request.status === 'Accepted' && (
                      <button className="btn btn-success" onClick={() => handlePayNow(request.id)}>Pay Now</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default MenteeRequest;
