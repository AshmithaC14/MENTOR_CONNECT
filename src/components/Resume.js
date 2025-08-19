// import React, { useState } from 'react';
// import {
//   Card,
//   CardContent,
//   CardMedia,
//   Typography,
//   Grid,
//   Button,
//   TextField,
//   Box,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   Avatar,
//   Chip,
//   Divider,
// } from '@mui/material';
// import { Person, Search } from '@mui/icons-material';

// // Sample data for mentors
// const mentorsData = [
//   {
//     id: 1,
//     name: 'Rehna',
//     expertise: 'Software Engineering',
//     experience: '8 years',
//     industry: 'Technology',
//     profilePicture: 'https://cdn7.dissolve.com/p/D929_68_565/D929_68_565_1200.jpg',
//     bio: 'Passionate software engineer with expertise in backend and full-stack development.',
//     resumeLink: 'https://example.com/resume-john',
//     skills: ['Java', 'Spring Boot', 'Microservices'],
//   },
//   {
//     id: 2,
//     name: 'Jane Smith',
//     expertise: 'Data Science',
//     experience: '5 years',
//     industry: 'Analytics',
//     profilePicture: 'https://apasseducation.com/wp-content/uploads/2019/02/shutterstock_388588375.jpg',
//     bio: 'Data scientist specializing in machine learning and AI research.',
//     resumeLink: 'https://example.com/resume-jane',
//     skills: ['Python', 'TensorFlow', 'AI/ML'],
//   },
//   // Additional mentors for better representation
//   {
//     id: 3,
//     name: 'Nancy',
//     expertise: 'Cybersecurity',
//     experience: '10 years',
//     industry: 'Finance',
//     profilePicture: 'https://www.teflcourse.net/cimage/webroot/img.php?src=/uploads/teacher-looking-camera-while-sitting-desk_23-21478852631.jpg&width=1000&q=80&sharpen',
//     bio: 'Cybersecurity expert focused on securing financial systems.',
//     resumeLink: 'https://example.com/resume-alice',
//     skills: ['Network Security', 'Firewalls', 'Encryption'],
//   },
//   {
//     id: 4,
//     name: 'Bob Williams',
//     expertise: 'UI/UX Design',
//     experience: '6 years',
//     industry: 'Design',
//     profilePicture: 'https://societyforeducators.org/wp-content/uploads/2021/12/portrait-of-smiling-male-school-teacher-standing-i-7KLZDMS.jpg',
//     bio: 'Creative designer with a keen eye for user-friendly interfaces.',
//     resumeLink: 'https://example.com/resume-bob',
//     skills: ['Figma', 'Adobe XD', 'Prototyping'],
//   },
//   {
//     id: 5,
//     name: 'Carol Catherine',
//     expertise: 'Project Management',
//     experience: '12 years',
//     industry: 'Construction',
//     profilePicture: 'https://www.alensa.ae/imagesCdn/16615/36126-800x600.jpg',
//     bio: 'Experienced project manager in large-scale construction projects.',
//     resumeLink: 'https://example.com/resume-carol',
//     skills: ['Agile', 'Scrum', 'Risk Management'],
//   },
//   {
//     id: 6,
//     name: 'Emy',
//     expertise: 'Marketing Strategy',
//     experience: '9 years',
//     industry: 'Retail',
//     profilePicture: 'https://png.pngtree.com/thumb_back/fh260/background/20220404/pngtree-female-teacher-in-classroom-teach-faculty-european-photo-image_8134204.jpg',
//     bio: 'Marketing strategist focused on digital branding.',
//     resumeLink: 'https://example.com/resume-emily',
//     skills: ['SEO', 'Content Marketing', 'Social Media'],
//   },
//   {
//     id: 7,
//     name: 'David Wilson',
//     expertise: 'Machine Learning',
//     experience: '7 years',
//     industry: 'AI',
//     profilePicture: 'https://i.pravatar.cc/150?img=8',
//     bio: 'Machine learning engineer working on cutting-edge AI projects.',
//     resumeLink: 'https://example.com/resume-david',
//     skills: ['TensorFlow', 'PyTorch', 'Data Science'],
//   },
// //   {
// //     id: 8,
// //     name: 'Frank Green',
// //     expertise: 'Cloud Computing',
// //     experience: '8 years',
// //     industry: 'IT',
// //     profilePicture: 'https://i.pravatar.cc/150?img=8',
// //     bio: 'Cloud solutions architect with expertise in AWS and Azure.',
// //     resumeLink: 'https://example.com/resume-frank',
// //     skills: ['AWS', 'Azure', 'Kubernetes'],
// //   },
//   {
//     id: 9,
//     name: 'Grace Thompson',
//     expertise: 'Human Resources',
//     experience: '11 years',
//     industry: 'Corporate',
//     profilePicture: 'https://i.pravatar.cc/150?img=9',
//     bio: 'HR professional with extensive recruitment experience.',
//     resumeLink: 'https://example.com/resume-grace',
//     skills: ['Recruitment', 'Training', 'Employee Relations'],
//   },
//   {
//     id: 10,
//     name: 'Henry Martin',
//     expertise: 'Blockchain Development',
//     experience: '4 years',
//     industry: 'FinTech',
//     profilePicture: 'https://i.pravatar.cc/150?img=10',
//     // profilePicture: 'https://pngimg.com/uploads/teacher/teacher_PNG76.png',
//     bio: 'Blockchain developer working on decentralized finance.',
//     resumeLink: 'https://example.com/resume-henry',
//     skills: ['Solidity', 'Ethereum', 'Smart Contracts'],
//   },
// ];

// function Resume() {
//   const [selectedMentor, setSelectedMentor] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [open, setOpen] = useState(false);

//   const handleSelectMentor = (mentor) => {
//     setSelectedMentor(mentor);
//     setOpen(true);
//   };

//   const handleClose = () => setOpen(false);

//   const filteredMentors = mentorsData.filter((mentor) =>
//     mentor.name.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   return (
//     <Box sx={{ padding: '20px', backgroundColor: 'black', minHeight: '100vh' }}>
//       <Typography variant="h3" align="center" gutterBottom color="#e8e8e8">
//         Choose Your Mentor
//       </Typography>

//       <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
//       <TextField
//   variant="outlined"
//   placeholder="Search mentors by name..."
//   InputProps={{
//     startAdornment: <Search sx={{ mr: 1, color: '#a67c00' }} />,
//   }}
//   onChange={(e) => setSearchTerm(e.target.value)}
//   sx={{
//     width: '50%',
//     '& .MuiOutlinedInput-root': {
//       color: '#a67c00', // Text color inside the TextField
//       '& fieldset': {
//         borderColor: '#a67c00',
//       },
//       '&:hover fieldset': {
//         borderColor: '#e8aa42',
//       },
//       '&.Mui-focused fieldset': {
//         borderColor: '#e8aa42',
//       },
//     },
//     '& .MuiInputBase-input': {
//       color: '#a67c00', // Sets the input text color
//     },
//     '& .MuiInputLabel-root': {
//       color: '#a67c00', // Placeholder text color
//     },
//   }}
// />

//       </Box>

//       <Grid container spacing={4} sx={{ paddingLeft: '50px', paddingRight: '16px' }}>
//         {filteredMentors.map((mentor) => (
//           <Grid item xs={12} sm={6} md={4} key={mentor.id}>
//             <Card sx={{ maxWidth: 345, boxShadow: 3, borderRadius: 2 }}>
//               <CardMedia
//                 component="img"
//                 height="220"
//                 image={mentor.profilePicture}
//                 alt={mentor.name}
//               />
//               <CardContent>
//                 <Typography gutterBottom variant="h5" component="div">
//                   {mentor.name}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   <strong>Expertise:</strong> {mentor.expertise}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   <strong>Experience:</strong> {mentor.experience}
//                 </Typography>
//                 <Typography variant="body2" color="text.secondary">
//                   <strong>Industry:</strong> {mentor.industry}
//                 </Typography>

//                 <Box sx={{ mt: 2 }}>
//                   {mentor.skills.map((skill, index) => (
//                     <Chip
//                       key={index}
//                       label={skill}
//                       icon={<Person />}
//                       sx={{ marginRight: 1, marginBottom: 1 }}
//                     />
//                   ))}
//                 </Box>
//               </CardContent>
//               <Button
//                 variant="contained"
//                 fullWidth
//                 onClick={() => handleSelectMentor(mentor)}
//                 sx={{
//                   color: '#e8e8e8',
//                   borderColor: '#a67c00',
//                   boxShadow: '0px 4px 12px rgba(0,0,0,0.3)',
//                   backgroundColor: '#a67c00',
//                   '&:hover': {
//                     backgroundColor: '#e8aa42',
//                     borderColor: '#e8aa42',
//                     color: '#a67c00',
//                   },
//                   borderTopLeftRadius: 0,
//                   borderTopRightRadius: 0,
//                 }}
//               >
//                 Select Mentor
//               </Button>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>

//       {selectedMentor && (
//         <Dialog open={open} onClose={handleClose}>
//           <DialogTitle>{selectedMentor.name}</DialogTitle>
//           <DialogContent>
//             <Avatar
//               src={selectedMentor.profilePicture}
//               sx={{ width: 80, height: 80, margin: '10px auto' }}
//             />
//             <Typography variant="h6" align="center" gutterBottom>
//               {selectedMentor.expertise}
//             </Typography>
//             <Divider sx={{ my: 2 }} />
//             <Typography variant="body1" paragraph>
//               {selectedMentor.bio}
//             </Typography>
//             <Typography variant="body2" color="text.secondary">
//               <strong>Experience:</strong> {selectedMentor.experience}
//             </Typography>
//             <Typography variant="body2" color="text.secondary">
//               <strong>Industry:</strong> {selectedMentor.industry}
//             </Typography>

//             <Box sx={{ mt: 2 }}>
//               {selectedMentor.skills.map((skill, index) => (
//                 <Chip
//                   key={index}
//                   label={skill}
//                   icon={<Person />}
//                   sx={{ marginRight: 1, marginBottom: 1 }}
//                 />
//               ))}
//             </Box>
//           </DialogContent>
//           <DialogActions>
//             <Button onClick={handleClose}>Close</Button>
//             <Button
//               href={selectedMentor.resumeLink}
//               target="_blank"
//               rel="noopener noreferrer"
//               variant="contained"
//               color="secondary"
//             >
//               View Resume
//             </Button>
//           </DialogActions>
//         </Dialog>
//       )}
//     </Box>
//   );
// }

// export default Resume;
// // import React, { useState } from 'react';
// // import {
// //   Card,
// //   CardContent,
// //   CardMedia,
// //   Typography,
// //   Grid,
// //   Button,
// //   TextField,
// //   Box,
// //   Dialog,
// //   DialogTitle,
// //   DialogContent,
// //   DialogActions,
// //   Avatar,
// //   Chip,
// //   Divider,
// // } from '@mui/material';
// // import { Person, Search } from '@mui/icons-material';

// // const mentorsData = [
// //     {
// //       id: 1,
// //       name: 'Rehna',
// //       expertise: 'Software Engineering',
// //       experience: '8 years',
// //       industry: 'Technology',
// //       profilePicture: 'https://cdn7.dissolve.com/p/D929_68_565/D929_68_565_1200.jpg',
// //       bio: 'Passionate software engineer with expertise in backend and full-stack development.',
// //       resumeLink: 'https://example.com/resume-john',
// //       skills: ['Java', 'Spring Boot', 'Microservices'],
// //     },
// //     {
// //       id: 2,
// //       name: 'Jane Smith',
// //       expertise: 'Data Science',
// //       experience: '5 years',
// //       industry: 'Analytics',
// //       profilePicture: 'https://apasseducation.com/wp-content/uploads/2019/02/shutterstock_388588375.jpg',
// //       bio: 'Data scientist specializing in machine learning and AI research.',
// //       resumeLink: 'https://example.com/resume-jane',
// //       skills: ['Python', 'TensorFlow', 'AI/ML'],
// //     },
// //     // Additional mentors for better representation
// //     {
// //       id: 3,
// //       name: 'Nancy',
// //       expertise: 'Cybersecurity',
// //       experience: '10 years',
// //       industry: 'Finance',
// //       profilePicture: 'https://www.teflcourse.net/cimage/webroot/img.php?src=/uploads/teacher-looking-camera-while-sitting-desk_23-21478852631.jpg&width=1000&q=80&sharpen',
// //       bio: 'Cybersecurity expert focused on securing financial systems.',
// //       resumeLink: 'https://example.com/resume-alice',
// //       skills: ['Network Security', 'Firewalls', 'Encryption'],
// //     },
// //     {
// //       id: 4,
// //       name: 'Bob Williams',
// //       expertise: 'UI/UX Design',
// //       experience: '6 years',
// //       industry: 'Design',
// //       profilePicture: 'https://societyforeducators.org/wp-content/uploads/2021/12/portrait-of-smiling-male-school-teacher-standing-i-7KLZDMS.jpg',
// //       bio: 'Creative designer with a keen eye for user-friendly interfaces.',
// //       resumeLink: 'https://example.com/resume-bob',
// //       skills: ['Figma', 'Adobe XD', 'Prototyping'],
// //     },
// //     {
// //       id: 5,
// //       name: 'Carol Catherine',
// //       expertise: 'Project Management',
// //       experience: '12 years',
// //       industry: 'Construction',
// //       profilePicture: 'https://pngimg.com/uploads/teacher/teacher_PNG76.png',
// //       bio: 'Experienced project manager in large-scale construction projects.',
// //       resumeLink: 'https://example.com/resume-carol',
// //       skills: ['Agile', 'Scrum', 'Risk Management'],
// //     },
// //     {
// //       id: 6,
// //       name: 'Emy',
// //       expertise: 'Marketing Strategy',
// //       experience: '9 years',
// //       industry: 'Retail',
// //       profilePicture: 'https://png.pngtree.com/thumb_back/fh260/background/20220404/pngtree-female-teacher-in-classroom-teach-faculty-european-photo-image_8134204.jpg',
// //       bio: 'Marketing strategist focused on digital branding.',
// //       resumeLink: 'https://example.com/resume-emily',
// //       skills: ['SEO', 'Content Marketing', 'Social Media'],
// //     },
// //     {
// //       id: 7,
// //       name: 'David Wilson',
// //       expertise: 'Machine Learning',
// //       experience: '7 years',
// //       industry: 'AI',
// //       profilePicture: 'https://thumbs.dreamstime.com/b/happy-male-teacher-pen-binder-sitting-portrait-mature-desk-classroom-36510111.jpg6',
// //       bio: 'Machine learning engineer working on cutting-edge AI projects.',
// //       resumeLink: 'https://example.com/resume-david',
// //       skills: ['TensorFlow', 'PyTorch', 'Data Science'],
// //     },
// //     {
// //       id: 8,
// //       name: 'Frank Green',
// //       expertise: 'Cloud Computing',
// //       experience: '8 years',
// //       industry: 'IT',
// //       profilePicture: 'https://i.pravatar.cc/150?img=8',
// //       bio: 'Cloud solutions architect with expertise in AWS and Azure.',
// //       resumeLink: 'https://example.com/resume-frank',
// //       skills: ['AWS', 'Azure', 'Kubernetes'],
// //     },
// //     {
// //       id: 9,
// //       name: 'Grace Thompson',
// //       expertise: 'Human Resources',
// //       experience: '11 years',
// //       industry: 'Corporate',
// //       profilePicture: 'https://i.pravatar.cc/150?img=9',
// //       bio: 'HR professional with extensive recruitment experience.',
// //       resumeLink: 'https://example.com/resume-grace',
// //       skills: ['Recruitment', 'Training', 'Employee Relations'],
// //     },
// //     {
// //       id: 10,
// //       name: 'Henry Martin',
// //       expertise: 'Blockchain Development',
// //       experience: '4 years',
// //       industry: 'FinTech',
// //       profilePicture: 'https://i.pravatar.cc/150?img=10',
// //       bio: 'Blockchain developer working on decentralized finance.',
// //       resumeLink: 'https://example.com/resume-henry',
// //       skills: ['Solidity', 'Ethereum', 'Smart Contracts'],
// //     },
// //   ];

// // function Resume() {
// //   const [selectedMentor, setSelectedMentor] = useState(null);
// //   const [searchTerm, setSearchTerm] = useState('');
// //   const [open, setOpen] = useState(false);

// //   const handleSelectMentor = (mentor) => {
// //     setSelectedMentor(mentor);
// //     setOpen(true);
// //   };

// //   const handleClose = () => setOpen(false);

// //   const filteredMentors = mentorsData.filter((mentor) =>
// //     mentor.name.toLowerCase().includes(searchTerm.toLowerCase())
// //   );

// //   return (
// //     <Box sx={{ padding: '20px', backgroundColor: 'black', minHeight: '100vh' }}>
// //       <Typography variant="h3" align="center" gutterBottom color="#e8e8e8">
// //         Choose Your Mentor
// //       </Typography>

// //       <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
// //         <TextField
// //           variant="outlined"
// //           placeholder="Search mentors by name..."
// //           InputProps={{
// //             startAdornment: <Search sx={{ mr: 1, color: '#a67c00' }} />,
// //           }}
// //           onChange={(e) => setSearchTerm(e.target.value)}
// //           sx={{
// //             width: '50%',
// //             '& .MuiOutlinedInput-root': {
// //               color: '#a67c00', // Text color inside the TextField
// //               '& fieldset': {
// //                 borderColor: '#a67c00',
// //               },
// //               '&:hover fieldset': {
// //                 borderColor: '#e8aa42',
// //               },
// //               '&.Mui-focused fieldset': {
// //                 borderColor: '#e8aa42',
// //               },
// //             },
// //             '& .MuiInputBase-input': {
// //               color: '#a67c00', // Sets the input text color
// //             },
// //             '& .MuiInputLabel-root': {
// //               color: '#a67c00', // Placeholder text color
// //             },
// //           }}
// //         />
// //       </Box>

// //       <Grid container spacing={4}>
// //         {filteredMentors.map((mentor) => (
// //           <Grid item xs={12} sm={6} md={4} key={mentor.id}>
// //             <Card sx={{ maxWidth: 345, boxShadow: 3, borderRadius: 2 }}>
// //               <CardMedia
// //                 component="img"
// //                 height="160"
// //                 image={mentor.profilePicture}
// //                 alt={mentor.name}
// //               />
// //               <CardContent>
// //                 <Typography gutterBottom variant="h5" component="div" sx={{ textAlign: 'center' }}>
// //                   {mentor.name}
// //                 </Typography>
// //                 <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
// //                   <strong>Expertise:</strong> {mentor.expertise}
// //                 </Typography>
// //                 <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
// //                   <strong>Experience:</strong> {mentor.experience}
// //                 </Typography>
// //                 <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
// //                   <strong>Industry:</strong> {mentor.industry}
// //                 </Typography>

// //                 <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
// //                   {mentor.skills.map((skill, index) => (
// //                     <Chip
// //                       key={index}
// //                       label={skill}
// //                       icon={<Person />}
// //                       sx={{ marginRight: 1, marginBottom: 1 }}
// //                     />
// //                   ))}
// //                 </Box>
// //               </CardContent>
// //               <Button
// //                 variant="contained"
// //                 fullWidth
// //                 onClick={() => handleSelectMentor(mentor)}
// //                 sx={{
// //                   color: '#e8e8e8',
// //                   borderColor: '#a67c00',
// //                   boxShadow: '0px 4px 12px rgba(0,0,0,0.3)',
// //                   backgroundColor: '#a67c00',
// //                   '&:hover': {
// //                     backgroundColor: '#e8aa42',
// //                     borderColor: '#e8aa42',
// //                     color: '#a67c00',
// //                   },
// //                   borderTopLeftRadius: 0,
// //                   borderTopRightRadius: 0,
// //                 }}
// //               >
// //                 Select Mentor
// //               </Button>
// //             </Card>
// //           </Grid>
// //         ))}
// //       </Grid>

// //       {selectedMentor && (
// //         <Dialog open={open} onClose={handleClose}>
// //           <DialogTitle sx={{ textAlign: 'center' }}>{selectedMentor.name}</DialogTitle>
// //           <DialogContent>
// //             <Avatar
// //               src={selectedMentor.profilePicture}
// //               sx={{ width: 80, height: 80, margin: '10px auto' }}
// //             />
// //             <Typography variant="h6" align="center" gutterBottom>
// //               {selectedMentor.expertise}
// //             </Typography>
// //             <Divider sx={{ my: 2 }} />
// //             <Typography variant="body1" paragraph sx={{ textAlign: 'center' }}>
// //               {selectedMentor.bio}
// //             </Typography>
// //             <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
// //               <strong>Experience:</strong> {selectedMentor.experience}
// //             </Typography>
// //             <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
// //               <strong>Industry:</strong> {selectedMentor.industry}
// //             </Typography>

// //             <Box sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}>
// //               {selectedMentor.skills.map((skill, index) => (
// //                 <Chip
// //                   key={index}
// //                   label={skill}
// //                   icon={<Person />}
// //                   sx={{ marginRight: 1, marginBottom: 1 }}
// //                 />
// //               ))}
// //             </Box>
// //           </DialogContent>
// //           <DialogActions>
// //             <Button onClick={handleClose}>Close</Button>
// //             <Button
// //               href={selectedMentor.resumeLink}
// //               target="_blank"
// //               rel="noopener noreferrer"
// //               variant="contained"
// //               color="secondary"
// //             >
// //               View Resume
// //             </Button>
// //           </DialogActions>
// //         </Dialog>
// //       )}
// //     </Box>
// //   );
// // }

// // export default Resume;
import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  Button,
  TextField,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Avatar,
  Chip,
  Divider,
} from '@mui/material';
import { Person, Search } from '@mui/icons-material';
import { Header } from './Header';
import Footer from './Footer';

// Sample data for mentors
const mentorsData = [
  {
    id: 1,
    name: 'Claudia Sugihen',
    expertise: 'Software Engineering',
    experience: '8 years',
    industry: 'Technology',
    profilePicture: 'https://media.istockphoto.com/id/1191193169/photo/portrait-of-a-confident-young-woman-at-the-park.jpg?b=1&s=612x612&w=0&k=20&c=StRxOnMZGBl3714zvEc2vHKJStEkgIfAcpo3zZ8UZ08=',
    bio: 'Passionate software engineer with expertise in backend and full-stack development.',
    resumeLink: 'https://d1xn1bcogdo8ve.cloudfront.net/1187/image.png',
    skills: ['Java', 'Spring Boot', 'Microservices'],
  },
  {
    id: 2,
    name: 'Christian Torres',
    expertise: 'Data Science',
    experience: '5 years',
    industry: 'Analytics',
    profilePicture: 'https://media.istockphoto.com/id/937519550/photo/successful-young-handsome-american-guy-banker-in-formal-outfit-on-pure-background-with-crossed.jpg?s=612x612&w=0&k=20&c=FytjzWc7etouTdoofqR0InMH5I7Sttu4jPR9BKfy33Y=',
    bio: 'Data scientist specializing in machine learning and AI research.',
    resumeLink: 'https://cdn.enhancv.com/images/544/i/aHR0cHM6Ly9jZG4uZW5oYW5jdi5jb20vcHJlZGVmaW5lZC1leGFtcGxlcy9lVGlwN1lWTWw0SkdHNFdVaWxRb21tU0pLc1lpWDN0Z2JCZUtBYk9ZL2ltYWdlLnBuZw~~.png',
    skills: ['Python', 'TensorFlow', 'AI/ML'],
  },
  // Additional mentors for better representation
  {
    id: 3,
    name: 'Marie Young',
    expertise: 'Cybersecurity',
    experience: '10 years',
    industry: 'Finance',
    profilePicture: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&dpr=1&w=500',
    bio: 'Cybersecurity expert focused on securing financial systems.',
    resumeLink: 'https://www.resume-now.com/sapp/uploads/2023/08/hero-new-resume-example-product-manager.svg',
    skills: ['Network Security', 'Firewalls', 'Encryption'],
  },
  {
    id: 4,
    name: 'Dano Schwaiger',
    expertise: 'UI/UX Design',
    experience: '6 years',
    industry: 'Design',
    profilePicture: 'https://t3.ftcdn.net/jpg/02/00/90/24/360_F_200902415_G4eZ9Ok3Ypd4SZZKjc8nqJyFVp1eOD6V.jpg',
    bio: 'Creative designer with a keen eye for user-friendly interfaces.',
    resumeLink: 'https://www.productmanagementexercises.com/blog/wp-content/uploads/2023/11/3-1-724x1024-1.webp',
    skills: ['Figma', 'Adobe XD', 'Prototyping'],
  },
  {
    id: 5,
    name: 'Sable Wilderose',
    expertise: 'Project Management',
    experience: '12 years',
    industry: 'Construction',
    profilePicture: 'https://st3.depositphotos.com/1037987/15097/i/450/depositphotos_150975580-stock-photo-portrait-of-businesswoman-in-office.jpg',
    bio: 'Experienced project manager in large-scale construction projects.',
    resumeLink: 'https://d1xn1bcogdo8ve.cloudfront.net/3768/image.png',
    skills: ['Agile', 'Scrum', 'Risk Management'],
  },
  {
    id: 6,
    name: 'Rachel Brandon',
    expertise: 'Marketing Strategy',
    experience: '9 years',
    industry: 'Retail',
    profilePicture: 'https://png.pngtree.com/thumb_back/fh260/background/20220404/pngtree-female-teacher-in-classroom-teach-faculty-european-photo-image_8134204.jpg',
    bio: 'Marketing strategist focused on digital branding.',
    resumeLink: 'https://resumekraft.com/wp-content/uploads/2023/10/Assistant-Production-supervisor-Resume-Example.jpg',
    skills: ['SEO', 'Content Marketing', 'Social Media'],
  },
  {
    id: 7,
    name: 'Ellie Santos',
    expertise: 'Machine Learning',
    experience: '7 years',
    industry: 'AI',
    profilePicture: 'https://media.istockphoto.com/id/1292742540/photo/woman-talking-in-video-call.jpg?s=612x612&w=0&k=20&c=mByKaNmxdoF0EhsJzOlBWgXev-qhSI1e1CU_qitHRRw=',
    bio: 'Machine learning engineer working on cutting-edge AI projects.',
    resumeLink: 'https://d25zcttzf44i59.cloudfront.net/senior-product-manager-resume-example.png',
    skills: ['TensorFlow', 'PyTorch', 'Data Science'],
  },
  {
    id: 8,
    name: 'Rob Smith',
    expertise: 'Cloud Computing',
    experience: '8 years',
    industry: 'IT',
    profilePicture: 'https://media.istockphoto.com/id/1309328823/photo/headshot-portrait-of-smiling-male-employee-in-office.webp?b=1&s=612x612&w=0&k=20&c=eU56mZTN4ZXYDJ2SR2DFcQahxEnIl3CiqpP3SOQVbbI=',
    bio: 'Cloud solutions architect with expertise in AWS and Azure.',
    resumeLink: 'https://www.resumebuilder.com/wp-content/uploads/2022/12/Computer-Science-Student-Resume-Example-Banner-Image.jpg',
    skills: ['AWS', 'Azure', 'Kubernetes'],
  },
  {
    id: 9,
    name: 'Matthew Eliot',
    expertise: 'Human Resources',
    experience: '11 years',
    industry: 'Corporate',
    profilePicture: 'https://media.istockphoto.com/id/1292475584/photo/headshot-portrait-of-smiling-biracial-man-posing.jpg?s=612x612&w=0&k=20&c=C0VEM0BwVlbjn-W4avWRTD6byW8oOrHcNwYTAt6ob-E=',
    bio: 'HR professional with extensive recruitment experience.',
    resumeLink: 'https://mycvcreator.com/administrator/wordtempimages/6145f7c4a55832.68413884.jpg',
    skills: ['Recruitment', 'Training', 'Employee Relations'],
  },
];

function Resume() {
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [open, setOpen] = useState(false);

  const handleSelectMentor = (mentor) => {
    setSelectedMentor(mentor);
    setOpen(true);
  };

  const handleClose = () => setOpen(false);

  const filteredMentors = mentorsData.filter((mentor) =>
    mentor.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
    {/* <Header/> */}
    <Box sx={{ padding: '20px', backgroundColor: 'black', minHeight: '100vh' }}>
      <Typography variant="h3" align="center" gutterBottom color="#e8e8e8">
        Choose Your Mentor
      </Typography>

      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 3 }}>
      <TextField
  variant="outlined"
  placeholder="Search mentors by name..."
  InputProps={{
    startAdornment: <Search sx={{ mr: 1, color: '#a67c00' }} />,
  }}
  onChange={(e) => setSearchTerm(e.target.value)}
  sx={{
    width: '50%',
    '& .MuiOutlinedInput-root': {
      color: '#a67c00', // Text color inside the TextField
      '& fieldset': {
        borderColor: '#a67c00',
      },
      '&:hover fieldset': {
        borderColor: '#e8aa42',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#e8aa42',
      },
    },
    '& .MuiInputBase-input': {
      color: '#a67c00', // Sets the input text color
    },
    '& .MuiInputLabel-root': {
      color: '#a67c00', // Placeholder text color
    },
  }}
/>

      </Box>

      <Grid container spacing={4} sx={{ paddingLeft: '55px', paddingRight: '16px' }}>
        {filteredMentors.map((mentor) => (
          <Grid item xs={12} sm={6} md={4} key={mentor.id}>
            <Card sx={{ maxWidth: 345, boxShadow: 3, borderRadius: 2 }}>
              <CardMedia
                component="img"
                height="160"
                image={mentor.profilePicture}
                alt={mentor.name}
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div">
                  {mentor.name}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Expertise:</strong> {mentor.expertise}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Experience:</strong> {mentor.experience}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  <strong>Industry:</strong> {mentor.industry}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  {mentor.skills.map((skill, index) => (
                    <Chip
                      key={index}
                      label={skill}
                      icon={<Person />}
                      sx={{ marginRight: 1, marginBottom: 1 }}
                    />
                  ))}
                </Box>
              </CardContent>
              <Button
                variant="contained"
                fullWidth
                onClick={() => handleSelectMentor(mentor)}
                sx={{
                  color: '#e8e8e8',
                  borderColor: '#a67c00',
                  boxShadow: '0px 4px 12px rgba(0,0,0,0.3)',
                  backgroundColor: '#a67c00',
                  '&:hover': {
                    backgroundColor: '#e8aa42',
                    borderColor: '#e8aa42',
                    color: '#a67c00',
                  },
                  borderTopLeftRadius: 0,
                  borderTopRightRadius: 0,
                }}
              >
                Select Mentor
              </Button>
            </Card>
          </Grid>
        ))}
      </Grid>

      {selectedMentor && (
        <Dialog open={open} onClose={handleClose}>
          <DialogTitle>{selectedMentor.name}</DialogTitle>
          <DialogContent>
            <Avatar
              src={selectedMentor.profilePicture}
              sx={{ width: 80, height: 80, margin: '10px auto' }}
            />
            <Typography variant="h6" align="center" gutterBottom>
              {selectedMentor.expertise}
            </Typography>
            <Divider sx={{ my: 2 }} />
            <Typography variant="body1" paragraph>
              {selectedMentor.bio}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Experience:</strong> {selectedMentor.experience}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              <strong>Industry:</strong> {selectedMentor.industry}
            </Typography>

            <Box sx={{ mt: 2 }}>
              {selectedMentor.skills.map((skill, index) => (
                <Chip
                  key={index}
                  label={skill}
                  icon={<Person />}
                  sx={{ marginRight: 1, marginBottom: 1 }}
                />
              ))}
            </Box>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Close</Button>
            {/* <Button
              href={selectedMentor.resumeLink}
              target="_blank"
              rel="noopener noreferrer"
              variant="contained"
              color="secondary"
            >
              View Resume
            </Button> */}
          </DialogActions>
        </Dialog>
      )}
    </Box>
    {/* <Footer/> */}
    </div>
  );
}

export default Resume;