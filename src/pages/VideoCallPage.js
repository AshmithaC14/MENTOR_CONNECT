// // src/pages/VideoCallPage.js
// import React from 'react';
// import { useParams } from 'react-router-dom';
// import JitsiComponent from '../components/JitsiComponent';

// const VideoCallPage = () => {
//   const { roomName } = useParams(); // Get room name from the URL
//   const displayName = 'Mentor'; // Replace with dynamic value if needed

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Video Call - {roomName}</h2>
//       <JitsiComponent roomName={roomName} displayName={displayName} />
//     </div>
//   );
// };

// export default VideoCallPage;
// src/pages/VideoCallPage.js
// import React from 'react';
// import { useParams } from 'react-router-dom';
// import JitsiComponent from '../components/JitsiComponent';

// const VideoCallPage = () => {
//   const { roomName } = useParams(); // Get room name from the URL
//   const displayName = 'Mentor'; // Replace with dynamic value if needed

//   return (
//     <div style={{
//       height: '100vh',   // Full viewport height
//       width: '100vw',    // Full viewport width
//       margin: 0,
//       padding: 0,
//       display: 'flex',
//       justifyContent: 'center',
//       alignItems: 'center',
//       backgroundColor: '#f0f0f0', // Optional background color
//     }}>
//       <JitsiComponent roomName={roomName} displayName={displayName} />
//     </div>
//   );
// };

// export default VideoCallPage;
import React from 'react';
import { useParams } from 'react-router-dom';
import JitsiComponent from '../components/JitsiComponent';

const VideoCallPage = () => {
  const { roomName } = useParams(); // Get room name from the URL
  const displayName = 'Mentor'; // Replace with dynamic value if needed

  return (
    <div style={{
      height: '100vh',   // Full viewport height
      width: '100vw',    // Full viewport width
      margin: 0,
      padding: 0,
      backgroundColor: '#f0f0f0', // Optional background color
      display: 'flex',
      flexDirection: 'column', // Flex direction column for Jitsi to fill up
    }}>
      <JitsiComponent roomName={roomName} displayName={displayName} />
    </div>
  );
};

export default VideoCallPage;
