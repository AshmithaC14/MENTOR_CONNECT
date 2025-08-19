// import React from 'react';
// import { Container, Grid, Typography, Card, CardContent, CardMedia, Button, Box, Divider, Avatar } from '@mui/material';
// import { Header } from './Header';
// import Footer from './Footer';

// // Sample blog data
// const blogPosts = [
//   {
//     title: "College Application Guide: Start Strong",
//     content: "Applying to college can be overwhelming, but with the right guidance, you can navigate it successfully. From choosing the right colleges to managing application deadlines, we offer a roadmap to keep you organized. Learn how to craft compelling essays, request strong recommendations, and complete each step with confidence. Start early, stay proactive, and let this guide be your companion to make the application process smoother and more manageable.",
//     image: "https://www.livewebtutors.com/img/blog/8KP_STKA-Complete-Guide-to-the-College-Application-Process.jpg",
//   },
//   {
//     title: "Finding Scholarships: Where to Begin",
//     content: "Scholarships can make a significant difference in covering college costs. In this article, we discuss how to find scholarships that align with your skills, interests, and academic achievements. Get insights into common scholarship requirements, tips for preparing standout applications, and the importance of staying organized with deadlines. Scholarships are within reach with the right approach—start here to uncover financial aid opportunities that can make your college dreams a reality.",
//     image: "https://t3.ftcdn.net/jpg/01/83/26/44/360_F_183264459_47VxoHg3bxToQIfAaMyGas649ChigCzb.jpg",
//   },
//   {
//     title: "Exploring Career Paths After High School",
//     content: "Deciding on a career path after high school is a big step. This guide helps you understand the various career fields available, how to assess your strengths and interests, and explore options that might resonate with your goals. Whether you’re leaning towards higher education or entering the workforce, we provide tips on setting achievable goals and developing skills that prepare you for success in any path you choose.",
//     image: "https://whatfix.com/blog/wp-content/uploads/2022/12/digital-transformation-3.jpg",
//   },
// ];

// // Mentor connect project introduction content
// const websiteDetails = {
//   description: "Our Mentor Connect Program is designed for high school seniors looking for guidance on college and career planning. This platform connects students with mentors to navigate college applications, scholarships, career exploration, and more.",
//   features: [
//     "Personalized Mentor Profiles",
//     "Video Call Sessions",
//     "Scholarship and Financial Aid Resources",
//     "Resume Review by Mentors",
//     "Career Guidance and Support",
//   ],
// };

// const testimonials = [
//   {
//     name: "John Doe",
//     feedback: "Mentor Connect helped me through every step of my college application process. The advice on building a standout resume, crafting my personal statement, and choosing the right colleges was invaluable. With Mentor Connect's guidance, I was able to approach each application with confidence and a clear plan. I highly recommend it to any student preparing for college.",
//     image: "https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg?s=612x612&w=0&k=20&c=buXwOYjA_tjt2O3-kcSKqkTp2lxKWJJ_Ttx2PhYe3VM=",
//   },
//   {
//     name: "Alex Johnson",
//     feedback: "Thanks to Mentor Connect, I discovered scholarship opportunities that I didn’t even know existed. The platform's scholarship resources helped me organize my applications and prioritize based on deadlines and criteria. Their guidance was instrumental in securing multiple scholarships, easing the financial burden of college significantly.",
//     image: "https://img.freepik.com/premium-photo/close-up-portrait-confident-young-businessman_171337-38422.jpg?semt=ais_hybrid",
//   },
//   {
//     name: "Emy",
//     feedback: "Through Mentor Connect, I gained valuable insights into career fields I hadn’t considered before. My mentor's support in assessing my strengths and exploring options helped me make an informed choice about my major. The resume building and interview tips provided also prepared me for real-world experiences.",
//     image: "https://img.freepik.com/premium-photo/headshot-photos-indian-women-dynamic-professions-occassions-indian-girl_978786-295.jpg",
//   },
// ];

// const upcomingEvents = [
//   {
//     title: "Scholarship Workshop",
//     date: "March 15, 2024",
//     description: "This workshop covers all aspects of applying for scholarships, including identifying opportunities that suit your profile, crafting personal essays, and organizing application materials. Students will gain insights from industry professionals and get tips on improving their chances of winning scholarships. Don't miss this opportunity to fund your education!",
//   },
//   {
//     title: "College Application Bootcamp",
//     date: "April 10, 2024",
//     description: "An intensive, one-day event designed to help you prepare your college applications. Participants will learn how to build a strong application, receive one-on-one guidance on essay writing, and get insider tips on what college admissions officers look for. This bootcamp is perfect for students who want to make a lasting impression.",
//   },
//   {
//     title: "Career Fair",
//     date: "May 22, 2024",
//     description: "Explore career options and meet potential mentors at our annual Career Fair. Engage with professionals from various fields, learn about industry trends, and gain valuable networking experience. Whether you're unsure of your career path or ready to dive into a specific field, this event offers opportunities to expand your professional horizons.",
//   },
// ];

// const resources = [
//   {
//     title: "SAT Preparation Guide",
//     link: "https://example.com/sat-prep",
//     description: "Preparing for the SAT can be daunting, but with the right approach, you can achieve a strong score. This guide provides a structured study plan, effective test-taking strategies, and resources for practice tests. Start early, stay disciplined, and make the most of this comprehensive guide to improve your SAT results.",
//   },
//   {
//     title: "College Financial Aid Basics",
//     link: "https://example.com/financial-aid",
//     description: "Understanding financial aid is crucial for college-bound students. This resource breaks down the basics of grants, loans, and scholarships, and provides a step-by-step guide to the application process. Learn how to navigate FAFSA, calculate college costs, and develop a financial plan that makes college more affordable.",
//   },
//   {
//     title: "Career Assessment Tools",
//     link: "https://example.com/career-assessment",
//     description: "Choosing the right career path starts with self-assessment. This collection of tools helps you identify your strengths, values, and interests, providing personalized career suggestions. Explore different industries and roles that align with your unique profile to make more informed career decisions.",
//   },
// ];

// const Blog = () => {
//   return (
//     <div>
//         <Header/>
//     <Container maxWidth="lg" style={{ backgroundColor: '#333333', color: '#FFFFFF', padding: '20px' }}>
//       {/* Website Introduction Section */}
//       <Box mt={4} mb={6} textAlign="center" style={{ backgroundColor: '#a67c00', padding: '20px', borderRadius: '8px' }}>
//         <Typography variant="h2" gutterBottom style={{ color: '#FFFFFF' }}>
//           Welcome to GlowBot Blog<br></br>A web page for Mentor Connection
//         </Typography>
//         <Typography variant="subtitle1" paragraph style={{ color: '#F0E68C' }}>
//           {websiteDetails.description}
//         </Typography>
//       </Box>
//       <Divider style={{ backgroundColor: '#F0E68C', marginBottom: '40px' }} />

//       {/* Blog Posts Section */}
//       <Box mt={6} mb={4} textAlign="center">
//         <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
//           Latest Blog Articles
//         </Typography>
//         <Typography variant="subtitle1" color="textSecondary" style={{ color: '#CCCCCC' }}>
//           Insights, guides, and resources to help you make informed decisions about college and career.
//         </Typography>
//       </Box>
//       <Grid container spacing={4}>
//         {blogPosts.map((post, index) => (
//           <Grid item xs={12} sm={6} md={4} key={index}>
//             <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
//               <CardMedia
//                 component="img"
//                 height="200"
//                 image={post.image}
//                 alt={post.title}
//               />
//               <CardContent>
//                 <Typography variant="h5" gutterBottom>
//                   {post.title}
//                 </Typography>
//                 <Typography variant="body2" color="textSecondary" style={{ color: '#DDDDDD' }}>
//                   {post.content}
//                 </Typography>
//               </CardContent>
//               <Box textAlign="center" pb={2}>
//                 <Button variant="contained" style={{ backgroundColor: '#a67c00', color: '#FFFFFF' }}>
//                   Read More
//                 </Button>
//               </Box>
//             </Card>
//           </Grid>
//         ))}
//       </Grid>
//       <Divider style={{ backgroundColor: '#F0E68C', marginTop: '40px', marginBottom: '40px' }} />

//       {/* Testimonials Section */}
//       <Box mt={8} mb={6} textAlign="center">
//         <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
//           What Our Students Say
//         </Typography>
//         <Grid container spacing={4} mt={2}>
//           {testimonials.map((testimonial, index) => (
//             <Grid item xs={12} md={4} key={index}>
//               <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
//                 <CardContent>
//                   <Avatar src={testimonial.image} alt={testimonial.name} sx={{ width: 60, height: 60, mx: 'auto', mb: 2 }} />
//                   <Typography variant="h6" gutterBottom>
//                     {testimonial.name}
//                   </Typography>
//                   <Typography variant="body2" color="textSecondary" style={{ color: '#DDDDDD' }}>
//                     {testimonial.feedback}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//       <Divider style={{ backgroundColor: '#F0E68C', marginBottom: '40px' }} />

//       {/* Upcoming Events Section */}
//       <Box mt={8} mb={6} textAlign="center">
//         <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
//           Upcoming Events
//         </Typography>
//         <Grid container spacing={4}>
//           {upcomingEvents.map((event, index) => (
//             <Grid item xs={12} md={4} key={index}>
//               <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
//                 <CardContent>
//                   <Typography variant="h6" gutterBottom>
//                     {event.title}
//                   </Typography>
//                   <Typography variant="subtitle2" gutterBottom style={{ color: '#CCCCCC' }}>
//                     {event.date}
//                   </Typography>
//                   <Typography variant="body2" color="textSecondary" style={{ color: '#DDDDDD' }}>
//                     {event.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//       <Divider style={{ backgroundColor: '#F0E68C', marginBottom: '40px' }} />

//       {/* Resources Section */}
//       <Box mt={8} mb={6} textAlign="center">
//         <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
//           Additional Resources
//         </Typography>
//         <Grid container spacing={4}>
//           {resources.map((resource, index) => (
//             <Grid item xs={12} md={4} key={index}>
//               <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
//                 <CardContent>
//                   <Typography variant="h6" gutterBottom>
//                     {resource.title}
//                   </Typography>
//                   <Typography variant="body2" color="textSecondary" style={{ color: '#DDDDDD' }}>
//                     {resource.description}
//                   </Typography>
//                 </CardContent>
//               </Card>
//             </Grid>
//           ))}
//         </Grid>
//       </Box>
//     </Container>
//     <Footer/>
//     </div>
//   );
// };

// export default Blog;
import React from 'react';
import { Grid, Typography, Card, CardContent, CardMedia, Button, Box, Divider, Avatar } from '@mui/material';

// Sample blog data
const blogPosts = [
  {
    title: "College Application Guide: Start Strong",
    content: "Applying to college can be overwhelming, but with the right guidance, you can navigate it successfully. From choosing the right colleges to managing application deadlines, we offer a roadmap to keep you organized. Learn how to craft compelling essays, request strong recommendations, and complete each step with confidence. Start early, stay proactive, and let this guide be your companion to make the application process smoother and more manageable.",
    image: "https://www.livewebtutors.com/img/blog/8KP_STKA-Complete-Guide-to-the-College-Application-Process.jpg",
  },
  {
    title: "Finding Scholarships: Where to Begin",
    content: "Scholarships can make a significant difference in covering college costs. In this article, we discuss how to find scholarships that align with your skills, interests, and academic achievements. Get insights into common scholarship requirements, tips for preparing standout applications, and the importance of staying organized with deadlines. Scholarships are within reach with the right approach—start here to uncover financial aid opportunities that can make your college dreams a reality.",
    image: "https://t3.ftcdn.net/jpg/01/83/26/44/360_F_183264459_47VxoHg3bxToQIfAaMyGas649ChigCzb.jpg",
  },
  {
    title: "Exploring Career Paths After High School",
    content: "Deciding on a career path after high school is a big step. This guide helps you understand the various career fields available, how to assess your strengths and interests, and explore options that might resonate with your goals. Whether you’re leaning towards higher education or entering the workforce, we provide tips on setting achievable goals and developing skills that prepare you for success in any path you choose.",
    image: "https://whatfix.com/blog/wp-content/uploads/2022/12/digital-transformation-3.jpg",
  },
];

// Mentor connect project introduction content
const websiteDetails = {
  description: "Our Mentor Connect Program is designed for high school seniors looking for guidance on college and career planning. This platform connects students with mentors to navigate college applications, scholarships, career exploration, and more.",
  features: [
    "Personalized Mentor Profiles",
    "Video Call Sessions",
    "Scholarship and Financial Aid Resources",
    "Resume Review by Mentors",
    "Career Guidance and Support",
  ],
};

const testimonials = [
  {
    name: "John Doe",
    feedback: "Mentor Connect helped me through every step of my college application process. The advice on building a standout resume, crafting my personal statement, and choosing the right colleges was invaluable. With Mentor Connect's guidance, I was able to approach each application with confidence and a clear plan. I highly recommend it to any student preparing for college.",
    image: "https://media.istockphoto.com/id/1399565382/photo/young-happy-mixed-race-businessman-standing-with-his-arms-crossed-working-alone-in-an-office.jpg?s=612x612&w=0&k=20&c=buXwOYjA_tjt2O3-kcSKqkTp2lxKWJJ_Ttx2PhYe3VM=",
  },
  {
    name: "Alex Johnson",
    feedback: "Thanks to Mentor Connect, I discovered scholarship opportunities that I didn’t even know existed. The platform's scholarship resources helped me organize my applications and prioritize based on deadlines and criteria. Their guidance was instrumental in securing multiple scholarships, easing the financial burden of college significantly.",
    image: "https://img.freepik.com/premium-photo/close-up-portrait-confident-young-businessman_171337-38422.jpg?semt=ais_hybrid",
  },
  {
    name: "Emy",
    feedback: "Through Mentor Connect, I gained valuable insights into career fields I hadn’t considered before. My mentor's support in assessing my strengths and exploring options helped me make an informed choice about my major. The resume building and interview tips provided also prepared me for real-world experiences.",
    image: "https://img.freepik.com/premium-photo/headshot-photos-indian-women-dynamic-professions-occassions-indian-girl_978786-295.jpg",
  },
];

const upcomingEvents = [
  {
    title: "Scholarship Workshop",
    date: "March 15, 2024",
    description: "This workshop covers all aspects of applying for scholarships, including identifying opportunities that suit your profile, crafting personal essays, and organizing application materials. Students will gain insights from industry professionals and get tips on improving their chances of winning scholarships. Don't miss this opportunity to fund your education!",
  },
  {
    title: "College Application Bootcamp",
    date: "April 10, 2024",
    description: "An intensive, one-day event designed to help you prepare your college applications. Participants will learn how to build a strong application, receive one-on-one guidance on essay writing, and get insider tips on what college admissions officers look for. This bootcamp is perfect for students who want to make a lasting impression.",
  },
  {
    title: "Career Fair",
    date: "May 22, 2024",
    description: "Explore career options and meet potential mentors at our annual Career Fair. Engage with professionals from various fields, learn about industry trends, and gain valuable networking experience. Whether you're unsure of your career path or ready to dive into a specific field, this event offers opportunities to expand your professional horizons.",
  },
];

const resources = [
  {
    title: "SAT Preparation Guide",
    link: "https://example.com/sat-prep",
    description: "Preparing for the SAT can be daunting, but with the right approach, you can achieve a strong score. This guide provides a structured study plan, effective test-taking strategies, and resources for practice tests. Start early, stay disciplined, and make the most of this comprehensive guide to improve your SAT results.",
  },
  {
    title: "College Financial Aid Basics",
    link: "https://example.com/financial-aid",
    description: "Understanding financial aid is crucial for college-bound students. This resource breaks down the basics of grants, loans, and scholarships, and provides a step-by-step guide to the application process. Learn how to navigate FAFSA, calculate college costs, and develop a financial plan that makes college more affordable.",
  },
  {
    title: "Career Assessment Tools",
    link: "https://example.com/career-assessment",
    description: "Choosing the right career path starts with self-assessment. This collection of tools helps you identify your strengths, values, and interests, providing personalized career suggestions. Explore different industries and roles that align with your unique profile to make more informed career decisions.",
  },
];

const Blog = () => {
  return (
    <Box style={{ backgroundColor: '#333333', color: '#FFFFFF', padding: '20px' }}>
      {/* Website Introduction Section */}
      <Box mt={4} mb={6} textAlign="center" style={{ backgroundColor: '#a67c00', padding: '20px', borderRadius: '8px' }}>
        <Typography variant="h2" gutterBottom style={{ color: '#FFFFFF' }}>
          Welcome to GlowBot Blog<br />A web page for Mentor Connection
        </Typography>
        <Typography variant="subtitle1" paragraph style={{ color: '#F0E68C' }}>
          {websiteDetails.description}
        </Typography>
      </Box>
      <Divider style={{ backgroundColor: '#F0E68C', marginBottom: '40px' }} />

      {/* Blog Posts Section */}
      <Box mt={6} mb={4} textAlign="center">
        <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
          Latest Blog Articles
        </Typography>
        <Typography variant="subtitle1" style={{ color: '#CCCCCC' }}>
          Insights, guides, and resources to help you make informed decisions about college and career.
        </Typography>
      </Box>
      <Grid container spacing={4}>
        {blogPosts.map((post, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
              <CardMedia component="img" height="200" image={post.image} alt={post.title} />
              <CardContent>
                <Typography variant="h5" gutterBottom>
                  {post.title}
                </Typography>
                <Typography variant="body2" style={{ color: '#DDDDDD' }}>
                  {post.content}
                </Typography>
              </CardContent>
              <Box textAlign="center" pb={2}>
                <Button variant="contained" style={{ backgroundColor: '#a67c00', color: '#FFFFFF' }}>
                  Read More
                </Button>
              </Box>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Divider style={{ backgroundColor: '#F0E68C', marginTop: '40px', marginBottom: '40px' }} />

      {/* Testimonials Section */}
      <Box mt={8} mb={6} textAlign="center">
        <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
          What Our Students Say
        </Typography>
        <Typography variant="subtitle1" style={{ color: '#CCCCCC' }}>
          Hear from those who have benefited from our guidance.
        </Typography>
      </Box>
      <Grid container spacing={4}>
        {testimonials.map((testimonial, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
              <CardContent>
                <Avatar alt={testimonial.name} src={testimonial.image} style={{ width: 60, height: 60, marginBottom: '16px' }} />
                <Typography variant="h6" gutterBottom style={{ color: '#F0E68C' }}>
                  {testimonial.name}
                </Typography>
                <Typography variant="body2" style={{ color: '#DDDDDD' }}>
                  {testimonial.feedback}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Divider style={{ backgroundColor: '#F0E68C', marginTop: '40px', marginBottom: '40px' }} />

      {/* Upcoming Events Section */}
      <Box mt={8} mb={6} textAlign="center">
        <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
          Upcoming Events
        </Typography>
        <Typography variant="subtitle1" style={{ color: '#CCCCCC' }}>
          Stay tuned for exciting events that will help you with your college and career journey.
        </Typography>
      </Box>
      <Grid container spacing={4}>
        {upcomingEvents.map((event, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom style={{ color: '#F0E68C' }}>
                  {event.title}
                </Typography>
                <Typography variant="body2" style={{ color: '#DDDDDD' }}>
                  {event.date}
                </Typography>
                <Typography variant="body2" style={{ color: '#DDDDDD', marginTop: '8px' }}>
                  {event.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Divider style={{ backgroundColor: '#F0E68C', marginTop: '40px', marginBottom: '40px' }} />

      {/* Resources Section */}
      <Box mt={8} mb={6} textAlign="center">
        <Typography variant="h4" gutterBottom style={{ color: '#F0E68C' }}>
          Helpful Resources
        </Typography>
        <Typography variant="subtitle1" style={{ color: '#CCCCCC' }}>
          Explore guides and tools that will help you in your college and career planning.
        </Typography>
      </Box>
      <Grid container spacing={4}>
        {resources.map((resource, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card style={{ backgroundColor: '#555555', color: '#FFFFFF' }}>
              <CardContent>
                <Typography variant="h6" gutterBottom style={{ color: '#F0E68C' }}>
                  {resource.title}
                </Typography>
                <Typography variant="body2" style={{ color: '#DDDDDD' }}>
                  {resource.description}
                </Typography>
                <Box textAlign="center" mt={2}>
                  <Button variant="contained" style={{ backgroundColor: '#a67c00', color: '#FFFFFF' }} href={resource.link}>
                    Learn More
                  </Button>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Blog;

