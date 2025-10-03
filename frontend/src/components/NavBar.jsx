import React from 'react';
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Typography,
  InputBase,
  alpha,
} from '@mui/material';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import HomeIcon from '@mui/icons-material/Home';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import LoginIcon from '@mui/icons-material/Login';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SearchIcon from '@mui/icons-material/Search';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <AppBar position="static" sx={{ backgroundColor: '#922bda' }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        
        {/* Logo / Title */}
        <Typography variant="h5" sx={{ fontWeight: 'bold', fontFamily: 'sans-serif' }}>
          Purplee
        </Typography>

        {/* Search Bar - Only on /home and /cart */}
        {['/home', '/cart'].includes(location.pathname) && (
          <Box sx={searchBoxStyle}>
            <SearchIcon
              sx={{ color: 'white', mr: 1, cursor: 'pointer' }}
              onClick={handleSearch}
            />
            <InputBase
              placeholder="Search…"
              sx={inputStyle}
              inputProps={{ 'aria-label': 'search' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
            />
          </Box>
        )}

        {/* Navigation Buttons */}
        <Box sx={{ display: 'flex', gap: 3 }}>
          <Link to="/" style={{ textDecoration: 'none' }}>
            <Button sx={navButtonStyle}>
              <LoginIcon />
              <Typography variant="caption">Login</Typography>
            </Button>
          </Link>

          <Link to="/home" style={{ textDecoration: 'none' }}>
            <Button sx={navButtonStyle}>
              <HomeIcon />
              <Typography variant="caption">Home</Typography>
            </Button>
          </Link>

          <Link to="/cart" style={{ textDecoration: 'none' }}>
            <Button sx={navButtonStyle}>
              <ShoppingCartIcon />
              <Typography variant="caption">Cart</Typography>
            </Button>
          </Link>

          <Link to="/profile" style={{ textDecoration: 'none' }}>
            <Button sx={navButtonStyle}>
              <AccountCircleIcon />
              <Typography variant="caption">Profile</Typography>
            </Button>
          </Link>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

// Styles
const navButtonStyle = {
  color: 'white',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  '&:hover': {
    backgroundColor: '#7e22ce',
  },
};

const searchBoxStyle = {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: alpha('#ffffff', 0.15),
  padding: '2px 10px',
  borderRadius: '4px',
  width: '300px',
};

const inputStyle = {
  color: 'white',
  width: '100%',
};

export default Navbar;
