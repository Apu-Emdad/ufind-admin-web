import React from 'react';
import { useState } from 'react';
// import { Link, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';

import './styles.scss';

import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import styled from '@emotion/styled';

// import RoleBasedMenuService from 'src/shared/services/role-based-menu-service';
// import { RoleMenu } from 'src/shared/models/role.model';
// import { setCommonMenuNavbarSelectedMenu } from 'src/redux/store/common-menu/common-menu-reducer';
import { Divider } from '@mui/material';

import { removeAuthData } from 'src/redux/store/auth/admin-auth-reducer';

const pages = ['About Us', 'Our Mission', 'Contact'];
const settings = ['Profile', 'Account'];

export default function DefaultNavbar() {
  const [anchorElNav, setAnchorElNav] = useState<null | HTMLElement>(null);
  const [anchorElUser, setAnchorElUser] = useState<null | HTMLElement>(null);
  // const roleBasedMenuService = new RoleBasedMenuService();

  // const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);

  // const primaryMenuList = roleBasedMenuService.getFilteredMenuList();

  const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElUser(null);
  };

  const handleLogout = () => {
    dispatch(removeAuthData(null));
    return;
  };

  // const handleNavigateTo = (router_link: string) => {
  //   navigate(`${router_link}`);
  // };

  // const handleNavItemClick = (menu: RoleMenu) => {
  //   dispatch(setCommonMenuNavbarSelectedMenu(menu));
  //   handleNavigateTo(menu?.router_link);
  // };

  // Might need later
  // const displayShortMenuList = () => {
  //   return (primaryMenuList as RoleMenu[])?.map((menu: RoleMenu) => (
  //     <Link
  //       to={'#'}
  //       onClick={() => handleNavItemClick(menu as RoleMenu)}
  //       style={{ textDecoration: 'none' }}
  //       key={`${menu?.router_link}-${menu?.name}`}
  //     >
  //       <Button sx={{ my: 2, color: 'white', display: 'block' }}>{menu?.name}</Button>
  //     </Link>
  //   ));
  // };

  return (
    <NavbarParent position="static" className="custom-header">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* responsive nav starts*/}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton
              className="ham-menu"
              size="large"
              aria-label="account of current user"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
            >
              <MenuIcon />
            </IconButton>
            <CustomMenu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'left',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'left',
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: 'block', md: 'none' },
              }}
            >
              {pages.map((page) => (
                <MenuItem key={page} onClick={handleCloseNavMenu}>
                  <Typography textAlign="center">{page}</Typography>
                </MenuItem>
              ))}
            </CustomMenu>
          </Box>
          {/* responsive nav ends*/}

          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>{/* {displayShortMenuList()} */}</Box>

          <Box sx={{ flexGrow: 0 }}>
            <Button className="username-btn">{(user as any)?.user_name}</Button>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar alt={(user as any)?.user_name.toUpperCase()} src="/static/images/avatar/2.jpg" />
              </IconButton>
            </Tooltip>
            <CustomMenu
              sx={{ mt: '45px' }}
              id="menu-appbar"
              anchorEl={anchorElUser}
              anchorOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              keepMounted
              transformOrigin={{
                vertical: 'top',
                horizontal: 'right',
              }}
              open={Boolean(anchorElUser)}
              onClose={handleCloseNavMenu}
            >
              <MenuItem>
                <Typography textAlign="center">{(user as any)?.user_name}</Typography>
              </MenuItem>
              <Divider />
              {settings.map((setting) => (
                <MenuItem key={setting} onClick={() => handleCloseNavMenu()}>
                  <Typography textAlign="center">{setting}</Typography>
                </MenuItem>
              ))}
              <MenuItem onClick={handleLogout}>
                <Typography textAlign="center">Logout</Typography>
              </MenuItem>
            </CustomMenu>
          </Box>
        </Toolbar>
      </Container>
    </NavbarParent>
  );
}

const NavbarParent = styled(AppBar)`
  background: #fff;
  box-shadow: 0px 1px 2px #00000029;
  position: sticky;
  top: 0;
  z-index: 999;

  .username-btn {
    cursor: auto;
    background: unset;
  }
`;

export const CustomMenu = styled(Menu)({
  '.MuiPaper-root': {
    boxShadow: 'rgba(100, 100, 111, 0.2) 0px 7px 29px 0px',

    '.MuiList-root': {
      background: '#FFF',
      padding: '8px',
      minWidth: '134px',
      display: 'flex',
      flexDirection: 'column',
      rowGap: '8px',

      '.MuiMenuItem-root': {
        transition: '0.5s',
        borderRadius: '4px',

        '&:hover': {
          background: '#da291cbf',
          color: '#FFF',
        },
      },
    },
  },
});
