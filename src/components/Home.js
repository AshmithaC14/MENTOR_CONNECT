import React from 'react';
import { Box, Button, Container, Typography, AppBar, Toolbar, Grid, Card, CardMedia, CardContent, CardActions } from '@mui/material';

// Main Component
const MentorConnectPage = () => {
  return (
    <Box>
      {/* Header Section */}
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" style={{ flexGrow: 1 }}>Mentor Connect</Typography>
          <Button color="inherit">Login</Button>
          <Button color="inherit">Sign Up</Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{ backgroundColor: '#f3f4f6', padding: 4, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h2" gutterBottom>
            Join Mentor Connect
          </Typography>
          <Typography variant="h6" gutterBottom>
            Connect with mentors who can guide and support your journey.
          </Typography>
          <Button variant="contained" color="primary" size="large">
            Get Started
          </Button>
        </Container>
      </Box>

      {/* About Section */}
      <Container maxWidth="md" sx={{ padding: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>About Us</Typography>
        <Typography variant="body1" paragraph>
          Mentor Connect is a platform designed to connect mentors with mentees. Our mission is to provide guidance, support, and insights to those looking to grow and learn from experienced mentors.
        </Typography>
        <Button variant="outlined" color="primary">Learn More</Button>
      </Container>

      {/* Mentor Profiles Section */}
      <Container maxWidth="lg" sx={{ padding: 4 }}>
        <Typography variant="h4" gutterBottom>Our Mentors</Typography>
        <Grid container spacing={3}>
          {[1, 2, 3].map((id) => (
            <Grid item xs={12} md={4} key={id}>
              <Card>
                <CardMedia
                  component="img"
                  height="200"
                  image="https://via.placeholder.com/200"
                  alt="Mentor Profile"
                />
                <CardContent>
                  <Typography variant="h5">Mentor Name {id}</Typography>
                  <Typography variant="body2">Specialization and Experience</Typography>
                </CardContent>
                <CardActions>
                  <Button size="small" color="primary">View Profile</Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Testimonial Section */}
      <Box sx={{ backgroundColor: '#e0f7fa', padding: 4, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h4" gutterBottom>Testimonials</Typography>
          <Typography variant="body1" paragraph>
            "Mentor Connect has changed my life. I've learned so much from my mentor!" - Mentee Name
          </Typography>
        </Container>
      </Box>

      {/* Video Section */}
      <Container maxWidth="md" sx={{ padding: 4, textAlign: 'center' }}>
        <Typography variant="h4" gutterBottom>How It Works</Typography>
        <Box sx={{ margin: '0 auto', maxWidth: '100%', height: '300px', overflow: 'hidden' }}>
          <iframe
            width="100%"
            height="300"
            src="https://www.youtube.com/embed/sample-video-id"
            title="How It Works Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </Box>
      </Container>

      {/* Call to Action Section */}
      <Box sx={{ backgroundColor: '#f3f4f6', padding: 4, textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="h4" gutterBottom>Ready to Make a Difference?</Typography>
          <Typography variant="body1" paragraph>
            Become a mentor or mentee today and start your journey with Mentor Connect.
          </Typography>
          <Button variant="contained" color="secondary" size="large">
            Join Now
          </Button>
        </Container>
      </Box>

      {/* Footer Section */}
      <Box sx={{ backgroundColor: '#333', color: '#fff', padding: 2, textAlign: 'center' }}>
        <Typography variant="body2">
          &copy; 2024 Mentor Connect | Privacy Policy | Terms of Service
        </Typography>
      </Box>
    </Box>
  );
};

export default MentorConnectPage;
