import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Box,
  Grid,
  Button,
  Stack,
  Container
} from '@mui/material';
import ProductCard from './ProductCard';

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

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [category, setCategory] = useState('all');

  useEffect(() => {
    axios
      .get('http://localhost:3001/products')
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  const filteredProducts =
    category === 'all'
      ? products
      : products.filter(c => c.category?.toLowerCase() === category.toLowerCase());

  return (
    <>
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
            {filteredProducts.map(product => (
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
            ))}
          </Grid>
        </Container>
      </Box>
    </>
  );
};

export default ProductList;