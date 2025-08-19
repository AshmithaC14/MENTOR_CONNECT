// // src/components/JitsiComponent.js
// import React, { useEffect } from 'react';

// const JitsiComponent = ({ roomName, displayName }) => {
//   useEffect(() => {
//     const domain = 'meet.jit.si'; // Jitsi public server
//     const options = {
//       roomName,
//       width: '100%',
//       height: 600,
//       parentNode: document.getElementById('jitsi-meeting'),
//       userInfo: {
//         displayName,
//       },
//       configOverwrite: {
//         startWithAudioMuted: true, // Optional: mute audio on start
//       },
//     };

//     const api = new window.JitsiMeetExternalAPI(domain, options);

//     // Cleanup when the component is unmounted
//     return () => {
//       api.dispose();
//     };
//   }, [roomName, displayName]);

//   return (
//     <div id="jitsi-meeting" style={{ height: '600px', width: '100%' }} />
//   );
// };

// export default JitsiComponent;
// src/components/JitsiComponent.js
// import React, { useEffect } from 'react';

// const JitsiComponent = ({ roomName, displayName }) => {
//   useEffect(() => {
//     // Create a function to load the Jitsi Meet API script
//     const loadJitsiApi = () => {
//       return new Promise((resolve, reject) => {
//         // Check if the API is already loaded
//         if (window.JitsiMeetExternalAPI) {
//           resolve();
//           return;
//         }

//         // Create a script element
//         const script = document.createElement('script');
//         script.src = 'https://meet.jit.si/external_api.js';
//         script.async = true;
//         script.onload = () => {
//           resolve(); // Resolve the promise when the script loads
//         };
//         script.onerror = () => {
//           reject(new Error('Failed to load the Jitsi API'));
//         };

//         // Append the script to the document head
//         document.head.appendChild(script);
//       });
//     };

//     // Load the Jitsi API and initialize the meeting
//     loadJitsiApi()
//       .then(() => {
//         const domain = 'meet.jit.si';
//         const options = {
//           roomName,
//           width: '100%',
//           height: 600,
//           parentNode: document.getElementById('jitsi-meeting'),
//           userInfo: {
//             displayName,
//           },
//           configOverwrite: {
//             startWithAudioMuted: true,
//           },
//         };

//         // Initialize the Jitsi meeting
//         const api = new window.JitsiMeetExternalAPI(domain, options);

//         // Cleanup on unmount
//         return () => {
//           api.dispose();
//         };
//       })
//       .catch(error => {
//         console.error(error);
//       });
//   }, [roomName, displayName]);

//   return <div id="jitsi-meeting" style={{ height: '600px', width: '100%' }} />;
// };

// export default JitsiComponent;
// src/components/JitsiComponent.js
// import React, { useEffect, useRef } from 'react';

// const JitsiComponent = ({ roomName, displayName }) => {
//   const apiRef = useRef(null); // Store the API instance

//   useEffect(() => {
//     // Load the Jitsi Meet API dynamically
//     const loadJitsiApi = () => {
//       return new Promise((resolve, reject) => {
//         // Check if the API is already loaded
//         if (window.JitsiMeetExternalAPI) {
//           resolve();
//           return;
//         }

//         // Create a script element
//         const script = document.createElement('script');
//         script.src = 'https://meet.jit.si/external_api.js';
//         script.async = true;
//         script.onload = () => {
//           resolve(); // Resolve the promise when the script loads
//         };
//         script.onerror = () => {
//           reject(new Error('Failed to load the Jitsi API'));
//         };

//         // Append the script to the document head
//         document.head.appendChild(script);
//       });
//     };

//     // Load the Jitsi API and initialize the meeting
//     loadJitsiApi()
//       .then(() => {
//         // Only initialize if the API is not already instantiated
//         if (!apiRef.current) {
//           const domain = 'meet.jit.si';
//           const options = {
//             roomName,
//             width: '100%',
//             height: 600,
//             parentNode: document.getElementById('jitsi-meeting'),
//             userInfo: {
//               displayName,
//             },
//             configOverwrite: {
//               startWithAudioMuted: true,
//             },
//           };

//           // Initialize the Jitsi meeting
//           apiRef.current = new window.JitsiMeetExternalAPI(domain, options);
//         }
//       })
//       .catch(error => {
//         console.error(error);
//       });

//     // Cleanup function to dispose of the API instance
//     return () => {
//       if (apiRef.current) {
//         apiRef.current.dispose();
//         apiRef.current = null; // Clear the reference
//       }
//     };
//   }, [roomName, displayName]); // Dependencies for the useEffect

//   return <div id="jitsi-meeting" style={{ height: '600px', width: '100%' }} />;
// };

// export default JitsiComponent;
import React, { useEffect, useRef } from 'react';

const JitsiComponent = ({ roomName, displayName }) => {
  const apiRef = useRef(null); // Store the API instance

  useEffect(() => {
    // Load the Jitsi Meet API dynamically
    const loadJitsiApi = () => {
      return new Promise((resolve, reject) => {
        // Check if the API is already loaded
        if (window.JitsiMeetExternalAPI) {
          resolve();
          return;
        }

        // Create a script element
        const script = document.createElement('script');
        script.src = 'https://meet.jit.si/external_api.js';
        script.async = true;
        script.onload = () => {
          resolve(); // Resolve the promise when the script loads
        };
        script.onerror = () => {
          reject(new Error('Failed to load the Jitsi API'));
        };

        // Append the script to the document head
        document.head.appendChild(script);
      });
    };

    // Load the Jitsi API and initialize the meeting
    loadJitsiApi()
      .then(() => {
        // Only initialize if the API is not already instantiated
        if (!apiRef.current) {
          const domain = 'meet.jit.si';
          const options = {
            roomName,
            width: '100%',   // Full width
            height: '100%',  // Full height
            parentNode: document.getElementById('jitsi-meeting'),
            userInfo: {
              displayName,
            },
            configOverwrite: {
              startWithAudioMuted: true,
            },
          };

          // Initialize the Jitsi meeting
          apiRef.current = new window.JitsiMeetExternalAPI(domain, options);
        }
      })
      .catch(error => {
        console.error(error);
      });

    // Cleanup function to dispose of the API instance
    return () => {
      if (apiRef.current) {
        apiRef.current.dispose();
        apiRef.current = null; // Clear the reference
      }
    };
  }, [roomName, displayName]); // Dependencies for the useEffect

  return <div id="jitsi-meeting" style={{ height: '100%', width: '100%' }} />; // Adjusted styles
};

export default JitsiComponent;
