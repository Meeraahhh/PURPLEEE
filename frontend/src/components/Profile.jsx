import React from 'react'
import Navbar from './Navbar'
import { Avatar, Button, TextField, Typography, Box } from '@mui/material'

const Profile = () => {
  return (
    <Box sx={{ bgcolor: '#f3e5f5', minHeight: '100vh', p: 3 }}>
      <Navbar />
      
      <Box
        sx={{
          maxWidth: 500,
          mx: 'auto',
          mt: 6,
          p: 4,
          bgcolor: 'white',
          borderRadius: 3,
          boxShadow: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 3,
        }}
      >
        <Typography variant="h4" fontWeight="bold" color="#6a1b9a">
          PROFILE
        </Typography>

        <Avatar sx={{ width: 100, height: 100, bgcolor: '#6a1b9a' }} />

        <TextField
          label="User Name"
          variant="outlined"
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
          label="Phone Number"
          variant="outlined"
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
          label="Email ID"
          variant="outlined"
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
          label="Date of Birth"
          variant="outlined"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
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
          label="Gender"
          variant="outlined"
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

        <Button
          variant="contained"
          sx={{
            bgcolor: '#6a1b9a',
            '&:hover': { bgcolor: '#4a148c' },
            fontWeight: 'bold',
            width: '100%',
            py: 1.5,
          }}
        >
          SUBMIT
        </Button>
      </Box>
    </Box>
  )
}

export default Profile
