import React, { useEffect, useState } from 'react'
import Admin from './Admin'
import { Button, Card, CardActions, CardContent, CardMedia, Grid, Typography } from '@mui/material'
import { Navigate, useNavigate } from 'react-router-dom'
import axios from 'axios'

const ViewProduct = () => {
    var[product,setproduct]=useState([])
  var navigate=useNavigate()
  // useEffect(()=>{},[]) syntax
  useEffect(()=>{
  axios.get("http://localhost:3005/view")
  .then((res)=>{
    console.log(res.data)
    setproduct(res.data)
  })
  },[])

  //delete function
  const deleteproduct=(id)=>{
    console.log(id)
    axios.delete("http://localhost:3005/delete/"+id)
    .then((res)=>{
      console.log(res.data.message)
      alert(res.data.message)
      window.location.reload()
    })
  }
  const updateproduct=(val)=>{
    navigate("/aproduct",{state:{val}})
  }
  
  return (
    <div>
        <br /><br />
        <Admin/>
      <Grid container spacing={2}>
      {product.map((val)=>{
        return(
          <Grid item xs={12} md={4} sm={6}>
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 440 }}
        image={val.Image}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {val.ProductName}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {val.Description}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" variant='contained' color='error' 
        onClick={()=>{deleteproduct(val._id)}}>Delete</Button>
        <Button size="small" variant='contained' color='success'
        onClick={()=>{updateproduct(val)}}>Update</Button>
      </CardActions>
    </Card> 
    </Grid>
    )

      })}
      </Grid>
    </div>
  )
}

export default ViewProduct
