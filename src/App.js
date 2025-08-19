// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import SignIn from './components/SignIn'; // Adjust the path if needed
import Home from './components/Home'; // Placeholder for Home component
import SignupForm from './components/MenteeSignUp'; // Placeholder for SignUp component
import MentorSignUp from './components/MentorSignUp'; // Placeholder for SignUp component
import StartMeetingPage from './components/StartMeetingPage';
import VideoCallPage from './pages/VideoCallPage';
import EbookCard from './components/EbookCard';
import MenteeRequest from './components/MenteeRequest';
import MentorReviewPage from './components/MentorReviewPage';
import HomePage from './components/HomePage';
import Resume from './components/Resume';
import FeedBack from './components/FeedBack';
import Faq from './components/Faq';
import Blog from './components/Blog';
import Scholarship from './components/Scholarship';
const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/homepage" />} />
        <Route path="/login" element={<SignIn />} />
        <Route path="/home" element={<Home />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/msignup" element={<MentorSignUp />} />
        <Route path="/homepage" element={<HomePage />} />
        <Route path="/meet" element={<StartMeetingPage />} />
        <Route path="/book" element={<EbookCard />} />
        <Route path="/video-call/:roomName" element={<VideoCallPage />} />
        <Route path="mentee" element={<MenteeRequest />} />
        <Route path="mentor" element={<MentorReviewPage />} />
        <Route path="resume" element={<Resume />} />
        <Route path="feedback" element={<FeedBack />} />
        <Route path="scoler" element={<Scholarship />} />
        <Route path="blog" element={<Blog/>} />
        <Route path="faq" element={<Faq />} />
      </Routes>
    </Router>
  );
};

export default App;
