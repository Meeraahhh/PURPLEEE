import { Button, TextField, Typography, Box } from '@mui/material'
import React, { useEffect, useState } from 'react'
import Admin from './Admin'
import { useLocation, useNavigate } from 'react-router-dom'
import axios from 'axios'

const AddProduct = () => {
  const [input, setInput] = useState({ ProductName: "", Price: "", Description: "", Image: "" })
  const navigate = useNavigate()
  const location = useLocation()
  console.log("loc", location.state)

  const inputHandler = (e) => {
    setInput({ ...input, [e.target.name]: e.target.value })
    console.log(input)
  }

  useEffect(() => {
    if (location.state !== null) {
      setInput({
        ProductName: location.state.val.ProductName,
        Price: location.state.val.Price,
        Description: location.state.val.Description,
        Image: location.state.val.Image,
      })
    }
  }, [location.state])

  const addHandler = () => {
    if (location.state !== null) {
      axios.put("http://localhost:3005/update/" + location.state.val._id, input)
        .then((res) => {
          console.log(res.data.message)
          alert(res.data.message)
          navigate('/vproduct') // Navigate to view page after update
        })
    }
    else {
      axios.post("http://localhost:3005/add", input)
        .then((res) => {
          console.log(res.data.message)
          alert(res.data.message)
          navigate('/vproduct') // Navigate to view page after add
        })
    }
  }

  return (
    <Box sx={{ bgcolor: '#f3e5f5', minHeight: '100vh', p: 3 }}>
      <Admin />
      <Box
        sx={{
          maxWidth: 500,
          mx: 'auto',
          mt: 4,
          p: 3,
          bgcolor: 'white',
          borderRadius: 2,
          boxShadow: 3,
          display: 'flex',
          flexDirection: 'column',
          gap: 3,
        }}
      >
        <Typography variant='h4' color="#6a1b9a" fontWeight="bold" textAlign="center">
          {location.state !== null ? "Update Product" : "Add Product"}
        </Typography>

        <TextField
          variant='outlined'
          label="Product Name"
          name="ProductName"
          value={input.ProductName}
          onChange={inputHandler}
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
          variant='outlined'
          label="Description"
          name="Description"
          value={input.Description}
          onChange={inputHandler}
          fullWidth
          multiline
          rows={3}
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
          variant='outlined'
          label="Price"
          name="Price"
          value={input.Price}
          onChange={inputHandler}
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
          variant='outlined'
          label="Image URL"
          name="Image"
          value={input.Image}
          onChange={inputHandler}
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
          variant='contained'
          onClick={addHandler}
          sx={{
            bgcolor: '#6a1b9a',
            '&:hover': { bgcolor: '#4a148c' },
            fontWeight: 'bold',
            py: 1.5,
          }}
        >
          {location.state !== null ? "Update" : "Add"}
        </Button>
      </Box>
    </Box>
  )
}

export default AddProduct
