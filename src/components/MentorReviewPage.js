// import React, { useState, useEffect } from 'react';
// import { initializeApp } from 'firebase/app';
// import { getFirestore, collection, onSnapshot, updateDoc, doc } from 'firebase/firestore';
// import 'bootstrap/dist/css/bootstrap.min.css';
// import { useNavigate } from 'react-router-dom';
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

// // Initialize Firebase and Firestore
// const app = initializeApp(firebaseConfig);
// const db = getFirestore(app);

// const MentorReviewPage = () => {
//   const [requests, setRequests] = useState([]);
//   const navigate = useNavigate();
//   useEffect(() => {
//     // Fetch real-time data from the "mentees" collection
//     const unsubscribe = onSnapshot(collection(db, 'request'), (snapshot) => {
//       setRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
//     });
//     return () => unsubscribe();
//   }, []);

//   const handleAccept = async (requestId) => {
//     const requestRef = doc(db, 'request', requestId);
//     await updateDoc(requestRef, { status: 'Accepted' });
//     navigate('/homepage');
//   };

//   const handleDecline = async (requestId) => {
//     const requestRef = doc(db, 'request', requestId);
//     await updateDoc(requestRef, { status: 'Declined', reason: 'Request not aligned with schedule' });
//   };

//   return (
//     <div className="container my-3">
//       <div className="card shadow-sm my-3">
//         <div className="card-header"><h5>Mentor Review Requests</h5></div>
//         <div className="card-body">
//           <table className="table table-striped">
//             <thead>
//               <tr>
//                 <th>Token</th>
//                 <th>Mentee</th>
//                 <th>Course</th>
//                 <th>Session</th>
//                 <th>Date/Time</th>
//                 <th>Duration</th>
//                 <th>Status</th>
//                 <th>Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {requests.map((request) => (
//                 <tr key={request.id}>
//                   <td>{request.token}</td>
//                   <td>{request.mentor ? request.mentor.name : 'Unknown'}</td>
//                   <td>{request.course}</td>
//                   <td>{request.session}</td>
//                   <td>{request.dateTime}</td>
//                   <td>{request.duration} hour(s)</td>
//                   <td className={`text-${request.status === 'Pending' ? 'info' : request.status === 'Accepted' ? 'success' : 'danger'}`}>
//                     {request.status}
//                     {request.status === 'Declined' && <span>: {request.reason}</span>}
//                   </td>
//                   <td>
//                     {request.status === 'Pending' && (
//                       <>
//                         <button className="btn btn-success mr-2" onClick={() => handleAccept(request.id)}>Accept</button>
//                         <button className="btn btn-danger" onClick={() => handleDecline(request.id)}>Decline</button>
//                       </>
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

// export default MentorReviewPage;
import React, { useState, useEffect } from 'react';
import { initializeApp } from 'firebase/app';
import { getFirestore, collection, onSnapshot, updateDoc, doc } from 'firebase/firestore';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useNavigate } from 'react-router-dom';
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

// Initialize Firebase and Firestore
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const MentorReviewPage = () => {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch real-time data from the "requests" collection
    const unsubscribe = onSnapshot(collection(db, 'request'), (snapshot) => {
      setRequests(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleAccept = async (requestId) => {
    const requestRef = doc(db, 'request', requestId);
    await updateDoc(requestRef, { status: 'Accepted' });
    navigate('/homepage');
  };

  const handleDecline = async (requestId) => {
    const requestRef = doc(db, 'request', requestId);
    await updateDoc(requestRef, { status: 'Declined', reason: 'Request not aligned with schedule' });
  };

  return (
    <div className="container my-3">
      <div className="card shadow-sm my-3">
        <div className="card-header"><h5>Mentor Review Requests</h5></div>
        <div className="card-body">
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Token</th>
                <th>Mentee</th>
                <th>Course</th>
                <th>Session</th>
                <th>Date/Time</th>
                <th>Duration</th>
                <th>Status</th>
                <th>Link</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((request) => (
                <tr key={request.id}>
                  <td>{request.token}</td>
                  <td>{request.mentor ? request.mentor.name : 'Unknown'}</td>
                  <td>{request.course}</td>
                  <td>{request.session}</td>
                  <td>{request.dateTime}</td>
                  <td>{request.duration} hour(s)</td>
                  {/* Corrected the dynamic className */}
                  <td className={`text-${request.status === 'Pending' ? 'info' : request.status === 'Accepted' ? 'success' : 'danger'}`}>
                    {request.status}
                    {request.status === 'Declined' && <span>: {request.reason}</span>}
                  </td>
                  {/* <td>
                    <a href={`/request/${request.id}`} className="btn btn-link" >Link</a>
                  </td> */}
                <td>
  <Button component={RouterLink} to="/meet" className="btn btn-link">
    Link
  </Button>
</td>

                  <td>
                    {request.status === 'Pending' && (
                      <>
                        <button className="btn btn-success mr-2" onClick={() => handleAccept(request.id)}>Accept</button>
                        <button className="btn btn-danger" onClick={() => handleDecline(request.id)}>Decline</button>
                      </>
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

export default MentorReviewPage;