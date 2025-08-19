import React, { useState, useEffect } from 'react';
import {
  Card,
  Container,
  CardContent,
  Typography,
  Box,
  Button,
  IconButton,
  Grid,
  Video,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { Header } from './Header';
import Footer from './Footer';
import { Link as RouterLink } from 'react-router-dom';
function HomePage() {
  const images = [
    'https://www.notta.ai/pictures/mentor-meeting.jpg',
    'https://smilingscholar.com/wp-content/uploads/2021/02/pexels-anna-shvets-3727459-scaled.jpg',
    'https://chronus.com/wp-content/uploads/2020/03/african-american-woman-black-girl-black-woman-chair-1181414-1024x684.jpg',
    // 'https://images.unsplash.com/photo-1553882279-0eb9c95e0b20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MXwyMDg4MjZ8MHwxfGFsbHwxfHx8fHx8fHwxNjYyMTIwMTI3&ixlib=rb-1.2.1&q=80&w=400',
    // 'https://images.unsplash.com/photo-1584657011983-e6cd5cd57382?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=MXwyMDg4MjZ8MHwxfGFsbHwxfHx8fHx8fHwxNjYyMTIwMTI3&ixlib=rb-1.2.1&q=80&w=400'
  ];

  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prevImage) => (prevImage + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const ExpandMore = styled((props) => {
    const { expand, ...other } = props;
    return <IconButton {...other} />;
  })(({ theme, expand }) => ({
    marginLeft: 'auto',
    transition: theme.transitions.create('transform', {
      duration: theme.transitions.duration.shortest,
    }),
  }));

  return (
    <div>
      <Header />
      <Container
        maxWidth="xl"
        sx={{
          height: '100vh',
          backgroundImage: `url(${images[currentImage]})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          transition: 'background-image 1.5s ease-in-out',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          color: 'white',
          padding: '1rem',
          backgroundColor: 'rgba(0,0,0,0.6)',
          boxShadow: 'inset 0 0 200px rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(2px)',
        }}
      >
        <Typography variant="h2" gutterBottom sx={{ fontWeight: 'bold', textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)' }}>
          Mentors Change Everything
        </Typography>
        <Typography variant="h6" paragraph sx={{ maxWidth: '600px', textShadow: '1px 1px 2px rgba(0, 0, 0, 0.4)' }}>
          The right mentor relationship can change a person’s life forever. Mentor Connect helps facilitate genuine, impactful relationships that empower and inspire.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', justifyContent: 'center', mt: 2 }}>
          <Button component={RouterLink} to="/mentee" variant="contained" size="large" sx={{ fontWeight: 'bold', backgroundColor: '#a67c00', color: 'white', boxShadow: '0px 4px 12px rgba(0,0,0,0.3)', '&:hover': { backgroundColor: '#e8aa42' } }}>
            Join as a Mentee
          </Button>
          <Button component={RouterLink} to="/resume" variant="outlined" size="large" sx={{ fontWeight: 'bold', color: 'white', borderColor: '#a67c00', '&:hover': { borderColor: '#e8aa42' } }}>
            Find a Mentor
          </Button>
        </Box>
      </Container>

      <Container sx={{ py: 4, textAlign: 'center', backgroundColor: '#f0f0f5' }}>
        <Typography variant="h4" component="h1" gutterBottom color="#333">
          About Mentor Connect
        </Typography>
        <Typography variant="body1" paragraph color="#555" sx={{ maxWidth: '700px', mx: 'auto' }}>
          Mentor Connect is a platform dedicated to fostering meaningful mentor-mentee relationships. We connect experienced professionals and passionate individuals with those seeking guidance in various aspects of their lives, from career advice to personal development.
        </Typography>
      </Container>

      <Container sx={{ py: 4, backgroundColor: '#f8f8fc' }}>
        <Typography variant="h4" component="h2" gutterBottom textAlign="center" color="#333">
          Benefits of Mentoring
        </Typography>
        <Grid container spacing={4}>
          {['Personal Growth', 'Career Development', 'Community and Networking', 'Skill Enhancement', 'Diversity and Inclusion','Increased Motivation'].map((benefit, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ minHeight: 200, borderRadius: 2, boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.1)' }}>
                <CardContent>
                  <Typography variant="h6" gutterBottom color="#333">
                    {benefit}
                  </Typography>
                  <Typography variant="body2" color="#666">
                    {index === 0 && 'Mentors help mentees achieve their goals, build confidence, and enhance their skills. Both mentors and mentees experience personal growth through these fulfilling connections.'}
                    {index === 1 && 'Mentoring opens doors to career opportunities, provides valuable insights, and offers professional guidance to help individuals reach their full potential.'}
                    {index === 2 && 'Being part of Mentor Connect expands your network and connects you with a community of like-minded people, offering continuous support and growth.'}
                    {index === 3 && 'Mentors can help mentees enhance specific skills relevant to their career goals, making them more competitive in their fields.'}
                    {index === 4 && 'Diversity in mentoring relationships fosters inclusion and broader perspectives, enriching the learning experience for both parties.'}
                    {index === 5 && 'Mentors help mentees stay motivated and accountable, encouraging consistent progress and keeping them on track toward their goals.'}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: 4, backgroundColor: '#e8e8f0' }}>
        <Typography variant="h4" component="h2" gutterBottom textAlign="center" color="#333">
          How Mentor Connect Works
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 3 }}>
  <iframe
    width="80%"
    height="450"
    src="https://www.youtube.com/embed/8GPMlrvU6N4"  // Use the embedded YouTube URL
    title="YouTube video player"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
    style={{ borderRadius: '10px', boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.1)' }}
  ></iframe>
</Box>

      </Container>

      <Container sx={{ py: 4, textAlign: 'center', backgroundColor: '#f0f0f5' }}>
        <Typography variant="h4" gutterBottom color="#333">
          What Our Members Say
        </Typography>
        <Grid container spacing={4}>
          {['"Mentor Connect matched me with a mentor who truly understands my career goals. Their guidance has been instrumental in my professional growth." — Sarah K.',
            '"I love being a mentor on Mentor Connect. Seeing my mentees succeed and grow makes the experience incredibly rewarding." — Michael B.',
            '"Connecting with someone who has been in my shoes has given me the confidence and clarity I needed to move forward in my career." — Alex T.'].map((quote, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ backgroundColor: '#f7f7fb', borderRadius: 2, boxShadow: '0px 8px 24px rgba(0, 0, 0, 0.1)' }}>
                <CardContent>
                  <Typography variant="body1" paragraph color="#333" sx={{ fontStyle: 'italic' }}>
                    {quote.split(' — ')[0]}
                  </Typography>
                  <Typography variant="body2" align="right" color="#777">
                    {quote.split(' — ')[1]}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Container sx={{ py: 4, textAlign: 'center', backgroundColor: '#f0f0f5' }}>
        <Typography variant="h4" gutterBottom color="#333">
          Join Mentor Connect Today
        </Typography>
        <Typography variant="body1" paragraph color="#555" sx={{ maxWidth: '700px', mx: 'auto' }}>
          Whether you’re looking for guidance or want to share your knowledge, Mentor Connect is the perfect place to make an impact. Sign up today and be part of a community dedicated to growth and support.
        </Typography>
        <Button component={RouterLink} to="/signup" variant="contained" size="large" sx={{ mt: 2, fontWeight: 'bold', backgroundColor: '#a67c00', color: 'white', boxShadow: '0px 4px 12px rgba(0,0,0,0.3)', '&:hover': { backgroundColor: '#e8aa42' } }}>
          Get Started
        </Button>
      </Container>
      <Footer />
    </div>
  );
}

export default HomePage;