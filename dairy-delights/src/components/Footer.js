import React from 'react';
import { Grid, Typography, Box, IconButton } from "@mui/material";
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Footer = () => (
  <Box sx={{ backgroundColor: 'white', p: 2 }}>
    <Grid container justifyContent="space-between" alignItems="center">
      
      {/* Left */}
      <Grid item xs={12} sm={4} sx={{ textAlign: { xs: 'center', sm: 'left' } }}>
        {/* Social Media Icons */}
        <Box sx={{ mb: 1 }}>
          <IconButton href="https://www.facebook.com" target="_blank" size="small">
            <FacebookIcon sx={{ color: 'black' }} />
          </IconButton>
          <IconButton href="https://www.instagram.com" target="_blank" size="small">
            <InstagramIcon sx={{ color: 'black' }} />
          </IconButton>
          <IconButton href="https://www.linkedin.com" target="_blank" size="small">
            <LinkedInIcon sx={{ color: 'black' }} />
          </IconButton>
        </Box>
        
        <Typography variant="body2" display="inline">
          © {new Date().getFullYear()} 
        </Typography>
        <Typography variant="body2" sx={{ color: '#5D4037', fontFamily: 'cursive', display: 'inline', fontSize: '0.8rem' }}>
          <b>Dairy Delights</b>
        </Typography>
        <Typography variant="body2" sx={{ display: 'block' }}>
          All rights reserved.
        </Typography>
      </Grid>

      {/* Middle */}
      <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
        <Typography variant="body2" sx={{ display: 'block' }}>
          <b>Know Us</b>
        </Typography>
        <Typography variant="body2" sx={{ display: 'block' }}>
          Contact Us
        </Typography>
        <Typography variant="body2" sx={{ display: 'block' }}>
          About Us
        </Typography>
      </Grid>

      {/* Right */}
      <Grid item xs={12} sm={4} sx={{ textAlign: { xs: 'center', sm: 'right' } }}>
        <Typography variant="body2" sx={{ display: 'block' }}>
          <b>Need Help</b>
        </Typography>
        <Typography variant="body2" sx={{ display: 'block' }}>
          FAQ
        </Typography>
        <Typography variant="body2" sx={{ display: 'block' }}>
          Terms and Conditions
        </Typography>
      </Grid>
    </Grid>
  </Box>
);

export default Footer;
