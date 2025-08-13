import React, { useState } from 'react';

import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import AppRegistrationIcon from '@mui/icons-material/AppRegistration';
import LoginIcon from '@mui/icons-material/Login';
import WebIcon from '@mui/icons-material/Web';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import MenuItem from '@mui/material/MenuItem';

import './styles.scss';
import { CustomMenu } from '../default-nav/default-navbar';

export default function BottomNav() {
  const [value, setValue] = useState('recents');

  const handleChange = (_event: React.SyntheticEvent, newValue: string) => {
    setValue(newValue);
  };

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <div className="bottom-navbar">
      <BottomNavigation sx={{ width: 500 }} value={value} onChange={handleChange} showLabels>
        <BottomNavigationAction label="Pages" value="pages" icon={<WebIcon />} onClick={handleClick} />
        <CustomMenu
          id="basic-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            'aria-labelledby': 'basic-button',
          }}
        >
          <MenuItem onClick={handleClose}>Profile</MenuItem>
          <MenuItem onClick={handleClose}>My account</MenuItem>
          <MenuItem onClick={handleClose}>Logout</MenuItem>
        </CustomMenu>
        <BottomNavigationAction label="Sign Up" value="signup" icon={<AppRegistrationIcon />} />
        <BottomNavigationAction label="Login" value="login" icon={<LoginIcon />} />
        <BottomNavigationAction label="User" value="user" icon={<AccountCircleIcon />} />
      </BottomNavigation>
    </div>
  );
}
