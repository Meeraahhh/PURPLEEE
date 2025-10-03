import React from 'react'
import { AppBar, Button, Toolbar, Box } from '@mui/material'
import { Link } from 'react-router-dom'

const Admin = () => {
  return (
    <div>
      <AppBar position="static" sx={{ bgcolor: 'purple' }}>
        <Toolbar>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Link to="/aproduct" style={{ textDecoration: 'none' }}>
              <Button variant="contained" color="secondary">
                ADD
              </Button>
            </Link>
            <Link to="/vproduct" style={{ textDecoration: 'none' }}>
              <Button variant="contained" color="secondary">
                VIEW
              </Button>
            </Link>
            <Link to="/" style={{ textDecoration: 'none' }}>
              <Button variant="contained" color="secondary">
                LOGOUT
              </Button>
            </Link>
          </Box>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default Admin
