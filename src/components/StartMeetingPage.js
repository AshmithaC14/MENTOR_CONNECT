// // src/components/StartMeetingPage.js
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const StartMeetingPage = () => {
//   const [roomName, setRoomName] = useState('');
//   const navigate = useNavigate();

//   const handleStartMeeting = () => {
//     if (roomName) {
//       navigate(`/video-call/${roomName}`);
//     }
//   };

//   return (
//     <div style={{ padding: '20px' }}>
//       <h2>Start a Video Call</h2>
//       <input
//         type="text"
//         placeholder="Enter Room Name"
//         value={roomName}
//         onChange={(e) => setRoomName(e.target.value)}
//         style={{ marginRight: '10px', padding: '8px' }}
//       />
//       <button onClick={handleStartMeeting} style={{ padding: '8px 12px' }}>
//         Start Meeting
//       </button>
//     </div>
//   );
// };

// export default StartMeetingPage;
// src/components/StartMeetingPage.js
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { Paper, TextField, Button, Typography, Box } from '@mui/material';

// const StartMeetingPage = () => {
//   const [roomName, setRoomName] = useState('');
//   const navigate = useNavigate();

//   const handleStartMeeting = () => {
//     if (roomName) {
//       navigate(`/video-call/${roomName}`);
//     }
//   };

//   return (
//     <Box 
//       display="flex" 
//       justifyContent="center" 
//       alignItems="center" 
//       minHeight="100vh" 
//       bgcolor="#f5f5f5"
//     >
//       <Paper elevation={3} style={{ padding: '30px', maxWidth: '400px', textAlign: 'center' }}>
//         <Typography variant="h4" component="h2" gutterBottom>
//           Start a Video Call
//         </Typography>
//         <TextField
//           fullWidth
//           variant="outlined"
//           label="Room Name"
//           placeholder="Enter Room Name"
//           value={roomName}
//           onChange={(e) => setRoomName(e.target.value)}
//           style={{ marginBottom: '20px' }}
//         />
//         <Button 
//           variant="contained" 
//           color="primary" 
//           onClick={handleStartMeeting}
//           fullWidth
//           style={{ padding: '10px 0' }}
//         >
//           Start Meeting
//         </Button>
//       </Paper>
//     </Box>
//   );
// };

// export default StartMeetingPage;
// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';

// const StartMeetingPage = () => {
//   const [roomName, setRoomName] = useState('');
//   const navigate = useNavigate();

//   const handleStartMeeting = () => {
//     if (roomName) {
//       navigate(`/video-call/${roomName}`);
//     }
//   };

//   return (
//     <div style={styles.container}>
//       <div style={styles.content}>
//         <h2 style={styles.heading}>Jitsi Meet</h2>
//         <p style={styles.subHeading}>Secure and high quality meetings</p>
//         <div style={styles.form}>
//           <input
//             type="text"
//             placeholder="Enter Room Name"
//             value={roomName}
//             onChange={(e) => setRoomName(e.target.value)}
//             style={styles.input}
//           />
//           <button onClick={handleStartMeeting} style={styles.button}>
//             Start meeting
//           </button>
//         </div>
//         <p style={styles.note}>
//           Or book a meeting URL in advance where you are the only moderator.
//         </p>
//       </div>
//     </div>
//   );
// };

// const styles = {
//   container: {
//     height: '100vh',
//     backgroundImage: 'url("/path/to/your/background/image.jpg")', // Update with the actual image path
//     backgroundSize: 'cover',
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//     textAlign: 'center',
//   },
//   content: {
//     backgroundColor: 'rgba(0, 0, 0, 0.5)',
//     padding: '40px',
//     borderRadius: '10px',
//     color: 'white',
//   },
//   heading: {
//     fontSize: '36px',
//     marginBottom: '10px',
//   },
//   subHeading: {
//     fontSize: '18px',
//     marginBottom: '30px',
//   },
//   form: {
//     display: 'flex',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
//   input: {
//     width: '300px',
//     padding: '10px',
//     fontSize: '16px',
//     borderRadius: '5px',
//     border: 'none',
//     marginRight: '10px',
//   },
//   button: {
//     padding: '10px 20px',
//     fontSize: '16px',
//     backgroundColor: '#007bff',
//     color: 'white',
//     border: 'none',
//     borderRadius: '5px',
//     cursor: 'pointer',
//   },
//   note: {
//     marginTop: '20px',
//     fontSize: '12px',
//     color: '#ccc',
//   },
// };

// export default StartMeetingPage;
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const StartMeetingPage = () => {
  const [roomName, setRoomName] = useState('');
  const [showSettings, setShowSettings] = useState(false);
  const [currentTime, setCurrentTime] = useState('');
  const navigate = useNavigate();

  // Handle starting the meeting
  const handleStartMeeting = () => {
    if (roomName) {
      navigate(`/video-call/${roomName}`);
    }
  };

  // Toggle the settings modal
  const toggleSettings = () => {
    setShowSettings(!showSettings);
  };

  // Update local time every second
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const time = now.toLocaleTimeString();
      setCurrentTime(time);
    }, 1000);
    return () => clearInterval(timer); // Cleanup timer
  }, []);

  return (
    <div style={styles.container}>
      {/* Settings icon */}
      <div style={styles.header}>
        <img
          src="/path/to/settings-icon.png" // Replace with actual settings icon path
          alt="Settings"
          onClick={toggleSettings}
          style={styles.settingsIcon}
        />
      </div>

      {/* Main content */}
      <div style={styles.contentWrapper}>
        <h2 style={styles.heading}>Jitsi Meet</h2>
        <p style={styles.subHeading}>Secure and high quality meetings</p>

        {/* Input form for room name */}
        <div style={styles.form}>
          <input
            type="text"
            placeholder="Enter Room Name"
            value={roomName}
            onChange={(e) => setRoomName(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleStartMeeting} style={styles.button}>
            Start meeting
          </button>
        </div>

        <p style={styles.note}>
          Or book a meeting URL in advance where you are the only moderator.
        </p>

        {/* Display local time */}
        <p style={styles.time}>Local Time: {currentTime}</p>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div style={styles.settingsModal}>
          <h3 style={styles.settingsTitle}>Settings</h3>
          <p style={styles.settingsOption}>Feature 1: Video Quality</p>
          <p style={styles.settingsOption}>Feature 2: Audio Settings</p>
          <p style={styles.settingsOption}>Feature 3: Screen Sharing Options</p>
          <button onClick={toggleSettings} style={styles.closeButton}>
            Close
          </button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    height: '100vh', // Full height of the viewport
    width: '100vw',  // Full width of the viewport
    backgroundImage: 'url("https://images.pexels.com/photos/1054218/pexels-photo-1054218.jpeg?cs=srgb&dl=pexels-stywo-1054218.jpg&fm=jpg")', // Replace with your background image
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    display: 'flex',
    justifyContent: 'center', // Centers the content horizontally
    alignItems: 'center', // Centers the content vertically
    position: 'relative',
    boxSizing: 'border-box',
  },
  header: {
    position: 'absolute',
    top: '20px',
    right: '20px',
  },
  settingsIcon: {
    width: '30px',
    height: '30px',
    cursor: 'pointer',
  },
  contentWrapper: {
    width: '100%', 
    maxWidth: '600px', // You can adjust the width as needed
    padding: '20px',
    backgroundColor: 'rgba(255, 255, 255, 0.8)', // Semi-transparent background for better contrast
    borderRadius: '8px',
    textAlign: 'center', // Ensure the text inside is centered
  },
  heading: {
    fontSize: '36px',
    marginBottom: '20px',
    color: '#000',
  },
  subHeading: {
    fontSize: '18px',
    marginBottom: '30px',
    color: '#333',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    marginBottom: '20px',
  },
  input: {
    padding: '12px',
    fontSize: '16px',
    borderRadius: '5px',
    border: '1px solid #ccc',
    marginBottom: '10px',
    width: '100%',
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: '#fff',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
  note: {
    fontSize: '14px',
    color: '#666',
    marginTop: '20px',
  },
  time: {
    fontSize: '16px',
    color: '#666',
    marginTop: '20px',
  },
  settingsModal: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#fff',
    padding: '30px',
    borderRadius: '10px',
    textAlign: 'center',
    zIndex: 10,
  },
  settingsTitle: {
    fontSize: '24px',
    marginBottom: '20px',
  },
  settingsOption: {
    fontSize: '16px',
    marginBottom: '10px',
  },
  closeButton: {
    marginTop: '20px',
    padding: '10px 20px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
  },
};

export default StartMeetingPage;
