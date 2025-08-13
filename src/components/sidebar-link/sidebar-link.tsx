import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';

import { LinkData } from '../sidebar/sidebar';
import { checkIsMobileView } from 'src/utils/mobile-view-checker';

import './styles.scss';

interface IProps {
  iconName?: string;
  iconUrl?: string;
  name: string;
  url?: string;
  children?: LinkData[];
}

export default function SidebarLink({ iconName, name, url, children }: IProps) {
  const [expanded, setExpanded] = useState<boolean>(false);
  const [mobileViewEnabled, setMobileViewEnabled] = useState<boolean>(false);

  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleChange = () => {
    setExpanded(!expanded);
    handleCollapseRootVisibility();
  };

  const handleCollapseRootVisibility = () => {
    if (expanded) {
      (document.querySelector('.MuiCollapse-root') as HTMLElement).style.display = 'none';
    } else {
      (document.querySelector('.MuiCollapse-root') as HTMLElement).style.display = 'block';
    }
  };

  const renderLinkWithAccordionChildren = () => {
    return (
      <Accordion expanded={expanded} onChange={handleChange}>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <span className="material-icons">{iconName}</span>
          <Typography>{name}</Typography>
        </AccordionSummary>
        {expanded ? (
          <AccordionDetails>
            {children?.map((data: LinkData) => {
              return (
                <SidebarLink
                  key={`${data?.name?.toLocaleLowerCase()}-${data?.id}`}
                  iconName={data?.iconName}
                  name={data?.name}
                  url={data?.url}
                  children={data?.children}
                />
              );
            })}
          </AccordionDetails>
        ) : null}
      </Accordion>
    );
  };

  const renderLinkWithMenuChildren = () => {
    return (
      <React.Fragment>
        <div className="link__data" onClick={handleClick}>
          <div className="link__icon">
            <div className="material-icons">{iconName}</div>
          </div>
          <div className="link__name">{name}</div>
        </div>
        <Menu
          id="basic-menu"
          className="links-mobile-menu"
          anchorEl={anchorEl}
          open={open}
          onClose={handleClose}
          MenuListProps={{
            'aria-labelledby': 'basic-button',
          }}
        >
          {children?.map((data: LinkData) => {
            return (
              <MenuItem>
                <SidebarLink
                  key={`${data?.name?.toLocaleLowerCase()}-${data?.id}`}
                  iconName={data?.iconName}
                  name={data?.name}
                  url={data?.url}
                  children={data?.children}
                />
              </MenuItem>
            );
          })}
        </Menu>
      </React.Fragment>
    );
  };

  const renderLinkWithNoChildren = () => {
    return (
      <React.Fragment>
        <div className="link__icon">
          <div className="material-icons">{iconName}</div>
        </div>
        <div className="link__name">
          {url === '#' ? <a href="#">{name}</a> : <Link to={url as string}>{name}</Link>}
        </div>
      </React.Fragment>
    );
  };

  useEffect(() => {
    const canMobileViewBeEnabled = () => {
      if (checkIsMobileView(1024)) {
        setMobileViewEnabled(true);
        return;
      }

      setMobileViewEnabled(false);
    };

    canMobileViewBeEnabled();

    window.addEventListener('resize', canMobileViewBeEnabled);

    return () => {
      window.removeEventListener('resize', canMobileViewBeEnabled);
    };
  }, []);

  return (
    <div className={(children as LinkData[])?.length > 0 && mobileViewEnabled ? 'link-elem' : 'link'}>
      {(children as LinkData[])?.length > 0
        ? mobileViewEnabled
          ? renderLinkWithMenuChildren()
          : renderLinkWithAccordionChildren()
        : renderLinkWithNoChildren()}
    </div>
  );
}
