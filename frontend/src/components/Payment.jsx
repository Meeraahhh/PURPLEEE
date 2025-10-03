import React, { useState } from "react";
import NavBar from "./NavBar";
import {
  Box,
  Button,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Container,
  Paper,
  Divider,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const total = location.state?.total || 0;

  const [paymentMethod, setPaymentMethod] = useState("UPI");

  let user = localStorage.getItem("user");
  try {
    user = JSON.parse(user);
  } catch {
    user = { email: user };
  }

  const handlePayment = async () => {
    try {
      alert(`${paymentMethod} Payment Successful!`);

      const user = JSON.parse(localStorage.getItem("user"));

      const cartRes = await axios.get("http://localhost:3004/cart");
      const cartItems = cartRes.data;

      await axios.post("http://localhost:3004/order", {
        userId: user?._id,
        products: cartItems,
        totalAmount: total,
        paymentMethod,
      });

      for (let item of cartItems) {
        await axios.delete(`http://localhost:3004/cart/${item._id}`);
      }

      navigate("/prdct");
    } catch (error) {
      console.error("Payment error:", error);
      alert("Something went wrong while processing your order.");
    }
  };

  return (
    <div>
      <NavBar />

      <Container maxWidth="sm">
        <Paper
          elevation={4}
          sx={{
            mt: 10,
            p: 4,
            borderRadius: 3,
            backgroundColor: "#fff",
          }}
        >
          <Typography
            variant="h4"
            align="center"
            gutterBottom
            sx={{ fontWeight: "bold", color: "var(--color-primary)" }}
          >
            Payment
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h6" sx={{ color: "text.secondary" }}>
            Total Amount:
          </Typography>
          <Typography variant="h5" sx={{ fontWeight: "bold", mb: 2 }}>
            ₹{total}
          </Typography>

          <Divider sx={{ my: 3 }} />

          <Box>
            <Typography variant="h6" gutterBottom>
              Choose Payment Method:
            </Typography>
            <RadioGroup
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <FormControlLabel value="UPI" control={<Radio />} label="UPI Payment" />
              <FormControlLabel value="COD" control={<Radio />} label="Cash on Delivery" />
            </RadioGroup>
          </Box>

          <Button
            variant="contained"
            fullWidth
            
            onClick={handlePayment}
          >
            Pay Now
          </Button>
        </Paper>
      </Container>
    </div>
  );
};

export default Payment;
