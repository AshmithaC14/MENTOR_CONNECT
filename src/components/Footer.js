import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton, Divider } from '@mui/material';
import { Facebook, Twitter, LinkedIn, Instagram } from '@mui/icons-material';

export function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#1c1c1e',
        color: '#e0e0e0',
        padding: '60px 0',
        mt: 4,
        textAlign: 'center',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="space-between">
          {/* Branding Section */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#ffffff' }}>
              Mentor Connect
            </Typography>
            <Typography variant="body2" color="#b0bec5" sx={{ fontStyle: 'italic' }}>
              Empowering growth through connections.
            </Typography>
          </Grid>

          {/* Quick Links Section */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="h6" gutterBottom color="#e3f2fd">
              Quick Links
            </Typography>
            <Box>
              {['Home', 'Programs', 'Mentors', 'Resume', 'Blog'].map((link) => (
                <Link
                  key={link}
                  href="#"
                  color="#b0bec5"
                  underline="hover"
                  sx={{
                    display: 'block',
                    my: 0.5,
                    fontSize: '0.9rem',
                    '&:hover': { color: '#ffffff', textDecoration: 'underline' },
                  }}
                >
                  {link}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Contact Section */}
          <Grid item xs={12} sm={4} md={3}>
            <Typography variant="h6" gutterBottom color="#e3f2fd">
              Contact Us
            </Typography>
            <Typography variant="body2" color="#b0bec5">
              support@mentorconnect.com
            </Typography>
            <Typography variant="body2" color="#b0bec5" gutterBottom>
              +1 (800) 123-4567
            </Typography>

            {/* Social Media Links */}
            <Box mt={2}>
              {[Facebook, Twitter, LinkedIn, Instagram].map((Icon, index) => (
                <IconButton
                  key={index}
                  color="inherit"
                  href="#"
                  sx={{
                    color: '#b0bec5',
                    mx: 0.5,
                    '&:hover': { color: '#ffffff', transform: 'scale(1.1)' },
                    transition: 'color 0.3s ease, transform 0.3s ease',
                  }}
                >
                  <Icon />
                </IconButton>
              ))}
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: '#37474f' }} />

        <Typography variant="body2" color="#b0bec5" sx={{ fontSize: '0.8rem' }}>
          © {new Date().getFullYear()} Mentor Connect. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;