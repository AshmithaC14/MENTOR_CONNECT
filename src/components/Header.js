import React from "react";
import { useNavigate } from 'react-router-dom';
import { Toolbar, AppBar, Container, Typography, Avatar, Box, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router-dom';
export function Header() {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#1c1c1e', boxShadow: 'none' }}>
      <Container maxWidth="xl" sx={{ height: '90px', display: 'flex', alignItems: 'center' }}>
        <Box
          component="nav"
          sx={{
            width: '100%',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {/* Logo */}
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#f0f0f5', fontFamily: 'serif' }}>
            GlowBot
          </Typography>

          {/* Navigation Links */}
          <Box sx={{ display: 'flex', gap: 3 }}>
          <RouterLink to="/homepage" style={{ color: 'white', textDecoration: 'none' }}>Home</RouterLink>
          <RouterLink to="/scoler" style={{ color: 'white', textDecoration: 'none' }}>Scholarship</RouterLink>
          <RouterLink to="/resume" style={{ color: 'white', textDecoration: 'none' }}>Mentor Profile</RouterLink>
          <RouterLink to="/feedback" style={{ color: 'white', textDecoration: 'none' }}>Feedback</RouterLink>
          <RouterLink to="/faq" style={{ color: 'white', textDecoration: 'none' }}>Faq</RouterLink>
          <RouterLink to="/blog" style={{ color: 'white', textDecoration: 'none' }}>Blog</RouterLink>
          {/* <a href="/resume" style={{ color: 'white', textDecoration: 'none' }}>Resume</a>
          <a href="/dashboard" style={{ color: 'white', textDecoration: 'none' }}>Dashboard</a>
          <a href="/feedbackreviews" style={{ color: 'white', textDecoration: 'none' }}>FeedbackReviews</a>
          <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Blog</a> */}
          </Box>

          {/* Buttons */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="outlined"
              sx={{
                color: '#e8e8e8',
                borderColor: '#a67c00',
                '&:hover': { borderColor: '#e8aa42', color: '#a67c00' },
              }}
              component={RouterLink} to="/login"
            >
              Login
            </Button>
            <Button
              variant="contained"
              sx={{
                backgroundColor: '#a67c00',
                color: 'white',
                boxShadow: '0px 4px 12px rgba(0, 0, 0, 0.3)',
                '&:hover': { backgroundColor: '#e8aa42' },
              }}
              component={RouterLink} to="/signup"
            >
              Register
            </Button>
          </Box>
        </Box>
      </Container>
    </AppBar>
  );
}