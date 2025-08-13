import { Box, Button, styled } from '@mui/material';

export const ModalContainer = styled(Box)({
  padding: 24,
  backgroundColor: 'white',
  borderRadius: 16,
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.2)',
  width: 400,
  minHeight: 200,
  maxHeight: 450,
  margin: '150px auto 0',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  alignItems: 'center',
  overflow: 'auto',
});

export const ModalButtonContainer = styled(Button)({
  mt: 2,
  display: 'flex',
  justifyContent: 'space-around',
  gap: '30px',
});
