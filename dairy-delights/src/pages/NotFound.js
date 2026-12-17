import React from 'react';
import { Container, Typography } from '@mui/material';

const NotFound = () => (
  <Container sx={{ mt: 10 }}>
    <Typography variant="h3" gutterBottom>404 - Page Not Found</Typography>
    <Typography>We couldn’t find what you’re looking for.</Typography>
  </Container>
);

export default NotFound;
