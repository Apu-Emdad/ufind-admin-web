import { ReactNode, useEffect, useState } from 'react';

import { Link } from 'react-router-dom';

import { useDispatch } from 'react-redux';
import { AppDispatch, AppStore } from 'src/redux';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { Box, styled } from '@mui/material';

import Logo from 'src/assets/images/static/u-find-logo.svg';

import './styles.scss';

import { removeAuthData } from 'src/redux/store/auth/admin-auth-reducer';

import GridViewIcon from '@mui/icons-material/GridView';

export type LinkData = {
  id: number;
  iconName: string;
  url: string;
  name: string;
  children?: LinkData[];
};

type SidebarProps = {
  children?: ReactNode;
};

export default function Sidebar({ children: _ }: SidebarProps) {
  const appStore = AppStore.getState();
  const menuTree = appStore.commonMenus.tree;
  const user = appStore.auth.user;

  const dispatch = useDispatch<AppDispatch>();

  const [menuList, setMenuList] = useState<any>([]);

  useEffect(() => {
    setMenuList(menuTree);
  }, [menuTree]);

  const handleLogOut = () => {
    dispatch(removeAuthData(null));
  };

  return (
    <SidebarParent className={'sidebar'}>
      <HeaderSection>
        <div className="u-find-logo">
          <Link to={'/admin'}>
            <img src={Logo} alt="" />
          </Link>
        </div>
        <div className="contents">
          <h2>U FIND</h2>
          <p style={{ fontWeight: 'bold' }}>WELFARE BENEFITS BOARD</p>
        </div>
      </HeaderSection>

      <LinksSection>
        <AccordionParent>
          <Accordion>
            <AccordionDetails>
              <Link to={'/admin'} className="dashboard-link">
                <GridViewIcon />
                Dashboard
              </Link>
            </AccordionDetails>
          </Accordion>

          {/* <Accordion>
            <AccordionDetails>
              <Link to={'/admin/user-manage'} className="dashboard-link">
                <GridViewIcon />
                User Management
              </Link>
            </AccordionDetails>
          </Accordion> */}

          {/* <Accordion>
            <AccordionDetails>
              <Link to={'/admin/hh-approval'} className="dashboard-link">
                <GridViewIcon sx={{ '.MuiSvgIcon-root': { color: '#3b3b3b' } }} />
                Data Verification
              </Link>
            </AccordionDetails>
          </Accordion> */}
          <Accordion>
            <AccordionDetails>
              <Link to={'/admin/settings/reports-2'} className="dashboard-link">
                <GridViewIcon sx={{ '.MuiSvgIcon-root': { color: '#3b3b3b' } }} />
                Report
              </Link>
            </AccordionDetails>
          </Accordion>

          {/* <Accordion>
            <AccordionDetails>
              <Link to={'/admin/data-collector'} className="dashboard-link">
                Data Collector
              </Link>
            </AccordionDetails>
          </Accordion> */}
        </AccordionParent>
        <AccordionParent>
          {menuList &&
            menuList?.map((menu: any) => {
              if (menu?.name === 'Common Resource' && (user as any)?.role_id === 12) return null;
              if (menu?.name === 'Languages' && (user as any)?.role_id === 12) return null;

              if (menu?.can_view)
                return (
                  <Accordion key={`${menu?.id}_${menu.name}`}>
                    <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1-content" id="panel1-header">
                      {menu.name}
                    </AccordionSummary>
                    {menu?.children?.length > 0 &&
                      menu.children.map((childMenu: any) => {
                        return (
                          <AccordionDetails key={`${childMenu?.router_link}_${childMenu.name}`}>
                            <Link to={`${childMenu.router_link}`}>{childMenu?.name}</Link>
                          </AccordionDetails>
                        );
                      })}
                  </Accordion>
                );

              return null;
            })}
        </AccordionParent>
      </LinksSection>

      <FooterSection>
        <Button className="logout" onClick={handleLogOut}>
          Logout
        </Button>
      </FooterSection>
    </SidebarParent>
  );
}

const FooterSection = styled(Box)`
  display: grid;
  place-items: center;

  .logout {
    background: #3b3b3b;
    border-radius: 3px;
    min-width: 180px;
    min-height: 40px;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    text-align: left;
    line-height: 20px;
    display: grid;
    place-items: center;

    &:hover {
      background: #3b3b3b;
    }
  }
`;

const HeaderSection = styled(Box)`
  border-bottom: 1px solid #3b3b3b;
  display: flex;
  column-gap: 10px;
  padding-bottom: 20px;

  .u-find-logo {
  }

  .contents {
    h2 {
      margin: 0;
      font-size: 28px;
      line-height: 32px;
      text-align: left;
      color: #3b3b3b;
    }

    p {
      color: #3b3b3b;
      margin: 0;
      font-size: 12px;
      text-align: left;
      line-height: 18px;
    }
  }
`;

const LinksSection = styled(Box)`
  height: 80%;
  overflow: auto;

  ::-webkit-scrollbar {
    width: 4px;
  }

  /* Track */
  &::-webkit-scrollbar-track {
    background: #efefef;
  }

  /* Handle */
  &::-webkit-scrollbar-thumb {
    background: #10101061;
  }

  /* Handle on hover */
  &::-webkit-scrollbar-thumb:hover {
    background: #555;
  }
`;

const SidebarParent = styled(Box)`
  background: #fff;
  padding: 0 20px;
`;

const AccordionParent = styled(Box)`
  .dashboard-link {
    color: #3b3b3b !important;
    font-size: 14px !important;
    text-align: left !important;
    line-height: 20px !important;
  }

  .MuiPaper-root {
    background: transparent;
    box-shadow: unset;

    .MuiAccordionSummary-content {
      color: #3b3b3b;
      font-size: 14px;
      text-align: left;
      line-height: 20px;
    }

    .MuiSvgIcon-root {
      // color: #fff;
    }

    .MuiAccordionDetails-root {
      display: flex;
      align-items: center;
      column-gap: 10px;

      a {
        color: #a3a3a3;
        font-size: 12px;
        text-align: left;
        line-height: 18px;
        display: flex;
        align-items: center;
        column-gap: 10px;
      }
    }

    &::before {
      content: unset;
    }
  }
`;
