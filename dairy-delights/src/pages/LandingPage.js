import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import {
  Button,
  Box,
  InputBase,
  Paper,
  Typography,
  Container,
  Grid,
  Stack
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const categories = [
  { label: 'ALL', value: 'all' },
  { label: 'MILK', value: 'milk' },
  { label: 'BUTTER', value: 'butter' },
  { label: 'BUTTER MILK', value: 'buttermilk' },
  { label: 'CHEESE', value: 'cheese' },
  { label: 'CURD', value: 'curd' },
  { label: 'CREAM', value: 'cream' },
  { label: 'YOGURT', value: 'yogurt' },
  { label: 'GHEE', value: 'ghee' },
  { label: 'PANEER', value: 'paneer' },
];

const LandingPage = () => {
  const [products, setProducts] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [category, setCategory] = useState('all');
  const navigate = useNavigate();

  // Fetch products using axios
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Use the same endpoint as ProductList component
        const response = await axios.get('http://localhost:3001/products');
        setProducts(response.data);
        console.log('Fetched products:', response.data);
      } catch (error) {
        console.error('Error fetching product list:', error);
      }
    };

    fetchProducts();
  }, []);

  // Handle search submission
  const handleSearch = () => {
    setSearchTerm(searchInput);
  };

  // Filter products by category and search term
  const filteredProducts = products.filter((product) => {
    const matchesCategory = category === 'all' || 
      product.category?.toLowerCase() === category.toLowerCase();
    const matchesSearch = product.productName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.name?.toLowerCase().includes(searchTerm.toLowerCase()); // Handle both possible name fields
    return matchesCategory && matchesSearch;
  });

  return (
    <Box sx={{ backgroundColor: '#f9f9f9', minHeight: 'calc(100vh - 140px)' }}>
      <Container maxWidth="xl">
        {/* Header Section */}
        <Box sx={{ py: 4, textAlign: 'center' }}>
          <Typography 
            variant="h3" 
            sx={{ 
              color: '#5D4037', 
              fontWeight: 'bold',
              mb: 1,
              fontFamily: 'serif'
            }}
          >
            Welcome To Dairy Delights
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#8D6E63',
              mb: 4
            }}
          >
            Fresh Dairy Products
          </Typography>

          {/* Admin Dashboard and Search Row */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 4,
              flexDirection: { xs: 'column', md: 'row' },
              gap: 2
            }}
          >
            {/* Admin Dashboard Button */}
            <Button
              variant="contained"
              onClick={() => navigate('/admin-login')}
              sx={{
                backgroundColor: '#5D4037',
                color: '#fff',
                px: 3,
                py: 1,
                fontWeight: 'bold',
                '&:hover': {
                  backgroundColor: '#4E342E',
                },
              }}
            >
              Admin Dashboard
            </Button>

            {/* Search Bar */}
            <Paper
              component="form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSearch();
              }}
              sx={{
                display: 'flex',
                alignItems: 'center',
                width: { xs: '100%', md: 400 },
                border: '2px solid #D7CCC8',
                borderRadius: 2,
                overflow: 'hidden',
                backgroundColor: 'white'
              }}
            >
              <InputBase
                sx={{ 
                  ml: 2, 
                  flex: 1, 
                  py: 1,
                  fontSize: '1rem'
                }}
                placeholder="Search dairy products..."
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
              />
              <Button
                type="submit"
                variant="contained"
                sx={{
                  backgroundColor: '#5D4037',
                  color: '#fff',
                  borderRadius: 0,
                  minWidth: 50,
                  height: 48,
                  '&:hover': {
                    backgroundColor: '#4E342E',
                  },
                }}
              >
                <SearchIcon />
              </Button>
            </Paper>
          </Box>
        </Box>
      </Container>

      {/* Category Navigation */}
      <Box sx={{ width: '100%', bgcolor: '#5D4037', py: 1 }}>
        <Container maxWidth="xl">
          <Stack
            direction="row"
            spacing={0}
            justifyContent="center"
            sx={{ 
              overflowX: 'auto',
              '&::-webkit-scrollbar': {
                height: '4px',
              },
              '&::-webkit-scrollbar-track': {
                backgroundColor: '#4E342E',
              },
              '&::-webkit-scrollbar-thumb': {
                backgroundColor: '#8D6E63',
                borderRadius: '2px',
              },
            }}
          >
            {categories.map(cat => (
              <Button
                key={cat.value}
                disableRipple
                onClick={() => setCategory(cat.value)}
                sx={{
                  borderRadius: 0,
                  color: category === cat.value ? '#FFE0B2' : '#BCAAA4',
                  backgroundColor: category === cat.value ? '#4E342E' : 'transparent',
                  px: 3,
                  py: 1.5,
                  minWidth: 'fit-content',
                  fontWeight: category === cat.value ? 'bold' : 'normal',
                  fontSize: '0.875rem',
                  textTransform: 'none',
                  whiteSpace: 'nowrap',
                  '&:hover': {
                    backgroundColor: '#4E342E',
                    color: '#FFE0B2'
                  }
                }}
              >
                {cat.label}
              </Button>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* Products Grid */}
      <Box sx={{ backgroundColor: '#D7CCC8', py: 4 }}>
        <Container maxWidth="xl">
          <Grid container spacing={3} justifyContent="center">
            {filteredProducts.length > 0 ? (
              filteredProducts.map(product => (
                <Grid 
                  item 
                  xs={12} 
                  sm={6} 
                  md={4} 
                  lg={3} 
                  xl={2} 
                  key={product.id}
                  sx={{ display: 'flex', justifyContent: 'center' }}
                >
                  <ProductCard product={product} />
                </Grid>
              ))
            ) : (
              <Grid item xs={12}>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    textAlign: 'center', 
                    color: '#5D4037',
                    py: 4 
                  }}
                >
                  No products found matching your search.
                </Typography>
              </Grid>
            )}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;