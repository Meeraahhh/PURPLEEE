import React, { useState } from 'react';
import {
  Button,
  TextField,
  Typography,
  Box,
  Paper,
  Link as MuiLink
} from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
  const [input, setInput] = useState({ Email: "", Password: "" });
  const navigate = useNavigate();

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value });
  };

  const loginHandler = () => {
    axios.post("http://localhost:3005/login", input)
      .then((res) => {
        alert(res.data.message);
        if (res.data.message === "Logged in successfully") {
          localStorage.setItem('user', JSON.stringify({
            email: res.data.email,
            name: res.data.name,
            userType: res.data.userType,
            id: res.data.userId
          }));

          if (res.data.userType === "admin") {
            navigate("/admin");
          } else {
            navigate("/home");
          }
        }
      })
      .catch((err) => {
        console.log("Connect to Network:", err);
        alert("Connect to Network");
      });
  };

  return (
    <Box
      sx={{
        backgroundColor: '#f4f0fb',
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Roboto, sans-serif'
      }}
    >
      <Paper
        elevation={4}
        sx={{
          padding: 5,
          borderRadius: 3,
          width: 400,
          backgroundColor: '#fff',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          boxShadow: '0 10px 20px rgba(128,0,128,0.1)'
        }}
      >
        <Typography variant="h4" align="center" sx={{ color: '#6a0dad', fontWeight: 'bold' }}>
          Welcome Back
        </Typography>

        <TextField
          label="Email"
          name="Email"
          value={input.Email}
          onChange={inputHandler}
          fullWidth
          variant="outlined"
        />

        <TextField
          label="Password"
          name="Password"
          type="password"
          value={input.Password}
          onChange={inputHandler}
          fullWidth
          variant="outlined"
        />

        <Button
          onClick={loginHandler}
          variant="contained"
          fullWidth
          sx={{
            backgroundColor: '#6a0dad',
            color: '#fff',
            textTransform: 'none',
            fontWeight: 'bold',
            '&:hover': {
              backgroundColor: '#580b9e'
            }
          }}
        >
          Login
        </Button>

        <Typography align="center" variant="body2">
          Don't have an account?{' '}
          <MuiLink component={Link} to="/lgn" sx={{ color: '#6a0dad', fontWeight: 'bold' }}>
            Sign Up
          </MuiLink>
        </Typography>
      </Paper>
    </Box>
  );
};

export default Login;
