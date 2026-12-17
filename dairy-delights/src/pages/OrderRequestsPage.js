import React, { useEffect, useState } from 'react';
import {
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Grid,
  Card,
  CardContent
} from '@mui/material';

const OrderRequestsPage = () => {
  const [orders, setOrders] = useState([]);

  // Sample product list (this should ideally come from your backend or API)
  const products = [
    { id: "1", name: "Bottled Milk" },
    { id: "2", name: "Milk Bottles" },
    { id: "3", name: "Milk Tetra Pack" },
    { id: "4", name: "Salted Butter" },
    { id: "5", name: "Plain Buttermilk" },
    { id: "6", name: "Cheese Cubes" },
    { id: "7", name: "Cheese Slice" },
    { id: "8", name: "Cheese Spread" },
    { id: "9", name: "Cow Milk" },
    { id: "10", name: "Cow Milk Tetra Pack" },
    { id: "11", name: "Plain Curd"},
    { id: "12", name: "Fresh Cream"},
    { id: "13", name: "Fruit Yogurt"},
    { id: "14", name: "Cow Ghee"},
    { id: "15", name: "Healthy Yogurt"},
    { id: "16", name: "White Butter"},
    { id: "17", name: "Paneer - Cottage Cheese"},
    { id: "18", name: "Peanut Butter"},
    { id: "19", name: "Plain Yogurt - Sweet"},
    // Add more products here...
  ];

  // Function to get the product name by productId
  const getProductName = (productId) => {
    const product = products.find(p => p.id === productId);
    return product ? product.name : 'Unknown Product';
  };

  useEffect(() => {
    fetch('http://localhost:3001/orders')
      .then((response) => response.json())
      .then((data) => {
        console.log(data); // Log the data to inspect its structure
        setOrders(data);
      });
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      {/* Dashboard Title */}
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
        Admin Dashboard
      </Typography>

      {/* Summary Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Total Orders
              </Typography>
              <Typography variant="h5">{orders.length}</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Last Customer
              </Typography>
              <Typography variant="h6">
                {orders.length > 0
                  ? `${orders[orders.length - 1].firstName} ${orders[orders.length - 1].lastName}`
                  : '—'}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Most Ordered Product
              </Typography>
              <Typography variant="h6">
                {
                  (() => {
                    const productCount = {};
                    orders.forEach((o) => {
                      const productName = getProductName(o.productId);
                      productCount[productName] = (productCount[productName] || 0) + 1;
                    });
                    const sorted = Object.entries(productCount).sort((a, b) => b[1] - a[1]);
                    return sorted.length ? sorted[0][0] : '—';
                  })()
                }
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Orders Table */}
      <Paper elevation={3}>
        <TableContainer>
          <Table>
            <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
              <TableRow>
                <TableCell><strong>Customer Name</strong></TableCell>
                <TableCell><strong>Product Name</strong></TableCell>
                <TableCell><strong>Quantity</strong></TableCell>
                <TableCell><strong>Address</strong></TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {orders.map((order, index) => (
                <TableRow key={index}>
                  {/* Accessing customer name */}
                  <TableCell>{`${order.firstName} ${order.lastName}`}</TableCell>
                  {/* Accessing product name using getProductName */}
                  <TableCell>{getProductName(order.productId)}</TableCell>
                  <TableCell>{order.quantity}</TableCell>
                  <TableCell>{`${order.address}, ${order.city}, ${order.state} ${order.zip}`}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default OrderRequestsPage;
