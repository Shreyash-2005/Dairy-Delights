import React from 'react';
import { AppBar, Toolbar, Typography, Box, IconButton } from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CallIcon from '@mui/icons-material/Call';
import { useNavigate } from 'react-router-dom';

const Header = () => {
  const navigate = useNavigate(); 
  return (
    <AppBar position="static" elevation={2} sx={{ backgroundColor: '#ffffff', borderBottom: '1px solid #e0e0e0' }}>
      <Toolbar sx={{ justifyContent: 'space-between', py: 1 }}>
        {/* Logo and Tagline */}
        <Box display="flex" alignItems="center" sx={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
          <Box>
            <Typography variant="h4" sx={{ color: '#5D4037', fontFamily: 'cursive', fontWeight: 'bold' }}>
              Dairy Delights
            </Typography>
          </Box>
        </Box>

        {/* Right-Aligned Icons */}
        <Box sx={{ display: 'flex', gap: 1 }}>
          <IconButton 
            aria-label="home" 
            onClick={() => navigate('/')}
            sx={{ 
              color: '#5D4037',
              '&:hover': { backgroundColor: '#f5f5f5' }
            }}
          >
            <HomeIcon />
          </IconButton>
          <IconButton 
            aria-label="cart"
            sx={{ 
              color: '#5D4037',
              '&:hover': { backgroundColor: '#f5f5f5' }
            }}
          >
            <ShoppingCartIcon />
          </IconButton>
          <IconButton 
            aria-label="call"
            sx={{ 
              color: '#5D4037',
              '&:hover': { backgroundColor: '#f5f5f5' }
            }}
          >
            <CallIcon />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;