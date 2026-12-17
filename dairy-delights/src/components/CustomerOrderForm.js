// bake-my-cake/src/components/CustomerOrderForm.js
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  TextField,
  Button,
  MenuItem,
  Grid,
  Snackbar,
  Alert,
  Typography,
  Box
} from '@mui/material';

const CustomerOrderForm = ({ product }) => {
  console.log('Product in CustomerOrderForm:', product); // Debugging line

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm();

  const [success, setSuccess] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);

  const onSubmit = (data) => {
    const orderData = {
      ...data,
      productId: product.id,
      productName: product.name,
      price: product.price,
      image: product.image,
      orderedAt: new Date().toISOString()
    };

    fetch('http://localhost:3001/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(orderData)
    })
      .then((res) => {
        if (res.ok) {
          setSuccess(true);
          setOpenSnackbar(true);
          reset();
        } else {
          console.error('Failed to save order');
        }
      })
      .catch((err) => console.error('Error:', err));
  };

  if (success) {
    return (
      <Box sx={{ textAlign: 'center', mt: 3 }}>
        <Typography variant="h6" color="success.main">
          🎉 Order Placed Successfully!
        </Typography>
        <Typography variant="body2" sx={{ mt: 1 }}>
          We'll start processing your order shortly.
        </Typography>
      </Box>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Product Name and Price */}
      <Box sx={{ mb: 3, textAlign: 'center' }}>
        {product && product.name ? (
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#5D4037' }}>
            {product.productName} {/* Product Name */}
          </Typography>
        ) : (
          <Typography variant="h5" sx={{ fontWeight: 'bold', color: '#5D4037' }}>
           
          </Typography>
        )}
        
      </Box>

      {/* Order Form Fields */}
      <Grid container spacing={2}>
        <Grid item xs={6}>
          <TextField
            variant="standard"
            label="First Name"
            fullWidth
            {...register('firstName', { required: true })}
            error={!!errors.firstName}
            helperText={errors.firstName && 'Required'}
          />
        </Grid>
        <Grid item xs={6}>
          <TextField
            variant="standard"
            label="Last Name"
            fullWidth
            {...register('lastName', { required: true })}
            error={!!errors.lastName}
            helperText={errors.lastName && 'Required'}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            variant="standard"
            label="Email"
            fullWidth
            {...register('email', {
              required: true,
              pattern: /^\S+@\S+$/i
            })}
            error={!!errors.email}
            helperText={errors.email && 'Enter valid email'}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            variant="standard"
            label="Phone"
            fullWidth
            {...register('phone', {
              required: true,
              pattern: /^[789]\d{9}$/
            })}
            error={!!errors.phone}
            helperText={errors.phone && 'Enter valid phone'}
          />
        </Grid>

        <Grid item xs={12}>
          <TextField
            variant="standard"
            type="date"
            label="Choose Delivery Date"
            fullWidth
            InputLabelProps={{ shrink: true }}
            {...register('deliveryDate', { required: true })}
            error={!!errors.deliveryDate}
            helperText={errors.deliveryDate && 'Required'}
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            variant="standard"
            type="number"
            label="Quantity"
            fullWidth
            {...register('quantity', {
              required: true,
              min: 1,
              max: 20
            })}
            error={!!errors.quantity}
            helperText={errors.quantity && 'Enter 1-20'}
          />
        </Grid>

        <Grid item xs={6}>
          <TextField
            variant="standard"
            select
            label="Weight/Pieces"
            fullWidth
            {...register('size', { required: true })}
            error={!!errors.size}
            helperText={errors.size && 'Required'}
          >
            {['2kg', '1kg', '500gm', '250gm', '6 pieces', '4 pieces'].map((option) => (
              <MenuItem key={option} value={option}>
                {option}
              </MenuItem>
            ))}
          </TextField>
        </Grid>

        <Grid item xs={12}>
          <TextField
            variant="standard"
            label="Address"
            fullWidth
            multiline
            rows={2}
            {...register('address', { required: true })}
            error={!!errors.address}
            helperText={errors.address && 'Required'}
          />
        </Grid>

        <Grid item xs={4}>
          <TextField
            variant="standard"
            label="City"
            fullWidth
            {...register('city', { required: true })}
            error={!!errors.city}
            helperText={errors.city && 'Required'}
          />
        </Grid>
        <Grid item xs={4}>
          <TextField
            variant="standard"
            label="State"
            fullWidth
            {...register('state', { required: true })}
            error={!!errors.state}
            helperText={errors.state && 'Required'}
          />
        </Grid>
        <Grid item xs={4}>
          <TextField
            variant="standard"
            label="Zip Code"
            fullWidth
            {...register('zip', {
              required: true,
              pattern: /^\d{6}$/
            })}
            error={!!errors.zip}
            helperText={errors.zip && 'Enter 6 digits'}
          />
        </Grid>

        <Grid item xs={6}>
          <Button type="reset" variant="outlined" color="secondary" fullWidth>
            Reset
          </Button>
        </Grid>
        <Grid item xs={6}>
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Submit
          </Button>
        </Grid>
      </Grid>

      <Snackbar
        open={openSnackbar}
        autoHideDuration={3000}
        onClose={() => setOpenSnackbar(false)}
      >
        <Alert severity="success" variant="filled">
          Order submitted!
        </Alert>
      </Snackbar>
    </form>
  );
};

export default CustomerOrderForm;
