// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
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
const analytics = getAnalytics(app);