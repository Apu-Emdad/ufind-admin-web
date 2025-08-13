import { Box, IconButton, styled } from '@mui/material';
import { AdminTitleContainer } from 'src/components/admin-title-box';

const width = '400px';
const title_height = '80px';

export const ParentModalContainer = styled(Box)({
  width: width,
  margin: '100px auto 0',
  maxHeight: '450px',
  overflow: 'auto',
});

export const ParentModalTitleContainer = styled(AdminTitleContainer)({
  display: 'flex',
  justifyContent: 'space-between',
  position: 'absolute',
  width: width,
  zIndex: 99,
  height: title_height,
});

export const ParentTreeContainer = styled(Box)({
  backgroundColor: '#fafafa',
  paddingBottom: '20px',
  borderRadius: '0 0 8px 8px',
  marginTop: title_height,
});

export const CloseButton = styled(IconButton)({
  width: '50px',
  height: '50px',
});
