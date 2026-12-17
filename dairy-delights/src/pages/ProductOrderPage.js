import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import {
  Box,
  Typography,
  Grid,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  ListItemIcon,
  Paper,
  Container
} from '@mui/material';
import CustomerOrderForm from '../components/CustomerOrderForm';
import CircleIcon from '@mui/icons-material/Circle';

const ProductOrderPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  useEffect(() => {
    axios
      .get(`http://localhost:3001/products/${id}`)
      .then((res) => {
        console.log('Fetched product:', res.data);
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching product:', err);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10, minHeight: '50vh', alignItems: 'center' }}>
        <CircularProgress sx={{ color: '#5D4037' }} />
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ textAlign: 'center', mt: 10, minHeight: '50vh' }}>
        <Typography variant="h6" sx={{ color: '#5D4037' }}>
          Product not found.
        </Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ backgroundColor: '#F3E5F5', minHeight: 'calc(100vh - 140px)', pt: 1 }}>
      <Container maxWidth="xl">
        <Grid
          container
          spacing={4}
          sx={{
            py: 4,
            flexDirection: isMobile ? 'column' : 'row',
          }}
        >
          {/* Left: Product Details */}
          <Grid item xs={12} md={6}>
            <Paper 
              elevation={4} 
              sx={{ 
                borderRadius: 3, 
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                border: '1px solid #EFEBE9'
              }}
            >
              {/* Image */}
              <Box
                component="img"
                src={`/${product.image}`} // Image from public/images
                alt={product.productName}
                sx={{ 
                  width: '100%', 
                  height: 400, 
                  objectFit: 'cover' 
                }}
              />
              
              <Box sx={{ p: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#5D4037', mb: 2 }}>
                  Product Details
                </Typography>
                
                <Typography variant="h6" sx={{ fontWeight: 600, mt: 2, mb: 1, color: '#4E342E' }}>
                  Description
                </Typography>
                <List dense>
                  {[ 
                    product.description || 'Premium quality dairy product made with care.',
                    'These premium dairy products are made from fresh, high-quality milk sourced from trusted suppliers.',
                    'Each product is carefully crafted to preserve its natural taste, nutrients, and freshness.'
                  ].map((item, index) => (
                    <ListItem key={index} sx={{ pl: 0 }}>
                      <ListItemIcon sx={{ minWidth: 20 }}>
                        <CircleIcon sx={{ fontSize: 6, color: '#5D4037' }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={item} 
                        sx={{ 
                          '& .MuiListItemText-primary': { 
                            fontSize: '0.9rem',
                            color: '#424242'
                          }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>

                <Typography variant="h6" sx={{ fontWeight: 600, mt: 3, mb: 1, color: '#4E342E' }}>
                  Delivery Information
                </Typography>
                <List dense>
                  {[ 
                    'All products are delivered fresh and are best consumed within the recommended time frame.',
                    'Each product is packaged securely to maintain quality and freshness during transit.',
                    'Orders are dispatched within 2-3 business days and delivered to your door.'
                  ].map((item, index) => (
                    <ListItem key={index} sx={{ pl: 0 }}>
                      <ListItemIcon sx={{ minWidth: 20 }}>
                        <CircleIcon sx={{ fontSize: 6, color: '#5D4037' }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={item}
                        sx={{ 
                          '& .MuiListItemText-primary': { 
                            fontSize: '0.9rem',
                            color: '#424242'
                          }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>

                <Typography variant="h6" sx={{ fontWeight: 600, mt: 3, mb: 1, color: '#4E342E' }}>
                  Care Instructions
                </Typography>
                <List dense>
                  {[ 
                    'Keep refrigerated at all times to preserve freshness and quality.',
                    'Store in an airtight container to prevent contamination.',
                    'Handle with care to avoid any leakage or damage.',
                    'Check expiry date before consumption.'
                  ].map((item, index) => (
                    <ListItem key={index} sx={{ pl: 0 }}>
                      <ListItemIcon sx={{ minWidth: 20 }}>
                        <CircleIcon sx={{ fontSize: 6, color: '#5D4037' }} />
                      </ListItemIcon>
                      <ListItemText 
                        primary={item}
                        sx={{ 
                          '& .MuiListItemText-primary': { 
                            fontSize: '0.9rem',
                            color: '#424242'
                          }
                        }}
                      />
                    </ListItem>
                  ))}
                </List>
              </Box>
            </Paper>
          </Grid>

          {/* Right: Order Form */}
          <Grid item xs={12} md={6}>
            <Box sx={{ position: 'sticky', top: 20 }}>
              <Paper 
                elevation={4}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  backgroundColor: '#ffffff',
                  border: '1px solid #EFEBE9'
                }}
              >
                {/* Product Header */}
                <Box sx={{ mb: 3 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 'bold', color: '#5D4037', flex: 1 }}>
                      {product.name}
                    </Typography>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#4E342E' }}>
                      <span role="img" aria-label="star">⭐</span> 
                      {product.rating?.toFixed(1) || '4.4'}
                    </Typography>
                  </Box>
                  
                  <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#E65100', mb: 2 }}>
                    ₹{product.price}
                  </Typography>
                  
                  <Divider sx={{ borderColor: '#D7CCC8' }} />
                </Box>

                {/* Order Form Section */}
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 3, color: '#4E342E' }}>
                  Place Your Order
                </Typography>
                <CustomerOrderForm product={product} />
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default ProductOrderPage;
