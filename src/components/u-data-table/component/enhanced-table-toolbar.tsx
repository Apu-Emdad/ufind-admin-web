import { Toolbar, alpha, Typography, IconButton, Menu, MenuItem } from '@mui/material';
import React from 'react';
import { UButton } from 'src/components/u-commons';
import { TitleTypography, FilterListSection, SearchInputFiled } from './styled';
import Tooltip from '@mui/material/Tooltip';
import DeleteIcon from '@mui/icons-material/Delete';
import { Data, Order } from 'src/shared/models/u-data-table.model';

interface EnhancedTableToolbarProps {
  numSelected: number;
  title: string;
  onRequestSort: (event: React.MouseEvent<unknown>, property: keyof Data) => void;
  onSelectAllClick: (event: React.ChangeEvent<HTMLInputElement>) => void;
  order: Order;
  orderBy: string;
  rowCount: number;
  headerData: any[];
}

const EnhancedTableToolbar: React.FC<EnhancedTableToolbarProps> = ({
  numSelected,
  title,
  onRequestSort,
  headerData,
}) => {
  const createSortHandler = (property: keyof Data) => (event: React.MouseEvent<unknown>) => {
    onRequestSort(event, property);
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
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        ...(numSelected > 0 && {
          bgcolor: (theme) => alpha(theme.palette.primary.main, theme.palette.action.activatedOpacity),
        }),
      }}
    >
      {numSelected > 0 ? (
        <Typography sx={{ flex: '1 1 100%' }} color="inherit" variant="subtitle1" component="div">
          {numSelected} selected
        </Typography>
      ) : (
        <TitleTypography sx={{ flex: '1 1 100%' }} variant="h6" id="tableTitle">
          {title}
        </TitleTypography>
      )}

      {numSelected > 0 ? (
        <Tooltip title="Delete">
          <IconButton>
            <DeleteIcon />
          </IconButton>
        </Tooltip>
      ) : (
        <Tooltip title="Filter list">
          <FilterListSection>
            <SearchInputFiled placeholder="Search Here" />
            <UButton
              id="basic-button"
              aria-controls={open ? 'basic-menu' : undefined}
              aria-haspopup="true"
              aria-expanded={open ? 'true' : undefined}
              onClick={handleClick}
            >
              Sort By
            </UButton>
            <Menu
              id="basic-menu"
              anchorEl={anchorEl}
              open={open}
              onClose={handleClose}
              MenuListProps={{
                'aria-labelledby': 'basic-button',
              }}
            >
              {headerData?.map((cell) =>
                cell?.id !== 'action' ? (
                  <MenuItem key={`${cell?.id}_${cell.label}`} onClick={createSortHandler(cell.id)}>
                    {/* {cell.label} */}
                  </MenuItem>
                ) : null,
              )}
            </Menu>
          </FilterListSection>
        </Tooltip>
      )}
    </Toolbar>
  );
};

export default EnhancedTableToolbar;
