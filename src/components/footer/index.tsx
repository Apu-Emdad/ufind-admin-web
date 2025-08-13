import React from 'react';
import { Link } from 'react-router-dom';

import { Container, Grid, Typography, styled } from '@mui/material';
import Button from '@mui/material/Button';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

import saveLogo from './../../assets/images/static/save-logo.svg';

import TranslateIcon from '@mui/icons-material/Translate';
import { LANGUAGE_LIST } from 'src/utils/language-list';

interface IProps {
  bottomNavEnabled?: boolean;
}

export function Footer({ bottomNavEnabled: _bottomNavEnabled = true }: IProps) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <UFindFooter>
      <Container>
        <Grid container>
          <Grid container md={6} alignItems={'center'} justifyContent={'flex-start'} columnGap={'20px'}>
            <FooterLink to={''}>Support</FooterLink>
            <FooterLink to={''}>Privacy</FooterLink>
            <FooterLink to={''}>Others</FooterLink>
            <DropdownBtn
              id="basic-button"
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick}
            >
              <span className="translate-icon">
                <TranslateIcon />
              </span>
              English
              <KeyboardArrowDownIcon />
            </DropdownBtn>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                'aria-labelledby': 'basic-button',
              }}
            >
              {LANGUAGE_LIST.map((item: any) => {
                return (
                  <MenuItem onClick={handleClose} key={item?.id}>
                    {item?.name}
                  </MenuItem>
                );
              })}
            </Menu>
          </Grid>
          <PoweredByGrid container md={6} alignItems={'end'} justifyContent={'flex-end'} flexDirection={'column'}>
            <Typography
              sx={{ fontSize: '16px', fontWeight: '600', lineHeight: '28px', textAlign: 'left', color: '#172B4D' }}
            >
              Powered By
            </Typography>
            <img src={saveLogo} alt="" />
          </PoweredByGrid>
        </Grid>
      </Container>
    </UFindFooter>
  );
}

const PoweredByGrid = styled(Grid)`
  img {
    width: 150px;
  }
`;

const DropdownBtn = styled(Button)`
  font-weight: bold;
  font-size: 16px;
  line-height: 30px;
  color: #1c2e40;
  padding: 0;
  display: flex;
  align-items: center;
  column-gap: 5px;

  .translate-icon {
    width: 24px;
    height: 24px;
    border-radius: 6px;
    background: #e4e4e4;
    display: grid;
    place-items: center;

    .MuiSvgIcon-root {
      width: 15px;
    }
  }
`;

const FooterLink = styled(Link)`
  font-weight: 500;
  font-size: 16px;
  line-height: 30px;
  color: #1c2e40;
`;

const UFindFooter = styled('div')`
  position: fixed;
  bottom: 0;
  height: 60px;
  width: 100%;
  margin-bottom: 20px;
`;
