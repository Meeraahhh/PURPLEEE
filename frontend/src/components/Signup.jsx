import { Button, TextField, Box, Typography } from '@mui/material'
import axios from 'axios'
import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Signup = () => {
  const [user, setUser] = useState({ Username: "", Email: "", Password: "", ConfirmPassword: "" })
  const navigate = useNavigate()

  const inputhandler = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value })
    console.log(user)
  }

  const addHandler = () => {
    axios.post("http://localhost:3005/signup", user)
      .then((res) => {
        if (res.data.success === true) {
          navigate("/")
          console.log(res.data.message)
          alert(res.data.message)
        }
      })
      .catch((err) => {
        console.log("SignUp Error : ", err)
        alert("Connect to Network")
      })
  }

  return (
    <Box
      sx={{
        bgcolor: '#f3e5f5',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        p: 3,
      }}
    >
      <Box
        sx={{
          bgcolor: 'white',
          p: 4,
          borderRadius: 3,
          boxShadow: 3,
          maxWidth: 400,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
          textAlign: 'center',
        }}
      >
        <Typography variant="h4" sx={{ color: '#6a1b9a', fontWeight: 'bold' }}>
          Signup Page
        </Typography>

        <TextField
          label="NAME"
          variant='outlined'
          name='Username'
          value={user.Username}
          onChange={inputhandler}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#6a1b9a' },
              '&:hover fieldset': { borderColor: '#4a148c' },
              '&.Mui-focused fieldset': { borderColor: '#4a148c' },
            },
            '& .MuiInputLabel-root': { color: '#6a1b9a' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#4a148c' },
          }}
        />
        <TextField
          label="EMAIL"
          variant='outlined'
          name='Email'
          value={user.Email}
          onChange={inputhandler}
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#6a1b9a' },
              '&:hover fieldset': { borderColor: '#4a148c' },
              '&.Mui-focused fieldset': { borderColor: '#4a148c' },
            },
            '& .MuiInputLabel-root': { color: '#6a1b9a' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#4a148c' },
          }}
        />
        <TextField
          label="PASSWORD"
          variant='outlined'
          name='Password'
          value={user.Password}
          onChange={inputhandler}
          type="password"
          fullWidth
          sx={{
            '& .MuiOutlinedInput-root': {
              '& fieldset': { borderColor: '#6a1b9a' },
              '&:hover fieldset': { borderColor: '#4a148c' },
              '&.Mui-focused fieldset': { borderColor: '#4a148c' },
            },
            '& .MuiInputLabel-root': { color: '#6a1b9a' },
            '& .MuiInputLabel-root.Mui-focused': { color: '#4a148c' },
          }}
        />

        <Box sx={{ display: 'flex', justifyContent: 'space-between', gap: 2 }}>
          <Link to='/profile' style={{ textDecoration: 'none', flex: 1 }}>
            <Button
              variant="contained"
              onClick={addHandler}
              fullWidth
              sx={{
                bgcolor: '#6a1b9a',
                '&:hover': { bgcolor: '#4a148c' },
                fontWeight: 'bold',
              }}
            >
              ENTER
            </Button>
          </Link>

          <Link to='/' style={{ textDecoration: 'none', flex: 1 }}>
            <Button
              variant='contained'
              fullWidth
              sx={{
                bgcolor: '#6a1b9a',
                '&:hover': { bgcolor: '#4a148c' },
                fontWeight: 'bold',
              }}
            >
              LOGIN
            </Button>
          </Link>
        </Box>
      </Box>
    </Box>
  )
}

export default Signup
