import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Divider,
  Box,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const productName = product.productName || 'Unnamed Product';
  const productPrice = product.price !== undefined ? product.price : 'N/A';

  return (
    <Card
      onClick={() => navigate(`/products/${product.id}`)}
      sx={{
        width: 250,
        height: 350,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxShadow: '0 4px 12px rgba(93, 64, 55, 0.15)',
        borderRadius: 3,
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        backgroundColor: '#ffffff',
        border: '1px solid #EFEBE9',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 24px rgba(93, 64, 55, 0.2)',
        },
      }}
    >
      {/* Image Container */}
      <Box sx={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
        <CardMedia
          component="img"
          image={product.image}
          alt={productName}
          sx={{
            width: '100%',
            height: 200,
            objectFit: 'cover',
            borderRadius: '12px 12px 0 0',
          }}
        />
      </Box>

      {/* Border between image and content */}
      <Divider sx={{ borderColor: '#D7CCC8', borderWidth: 1 }} />

      {/* Product Info */}
      <CardContent sx={{ textAlign: 'center', py: 2, px: 2 }}>
        <Typography 
          variant="h6" 
          gutterBottom 
          noWrap
          sx={{
            fontWeight: 600,
            color: '#5D4037',
            fontSize: '1rem',
            mb: 1
          }}
        >
          {productName}
        </Typography>
        <Typography 
          variant="h6" 
          sx={{ 
            fontWeight: 'bold',
            color: '#4E342E',
            fontSize: '1.1rem'
          }}
        >
          ₹{productPrice}
        </Typography>
      </CardContent>
    </Card>
  );
};

export default ProductCard;