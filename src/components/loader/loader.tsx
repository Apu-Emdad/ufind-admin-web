import { Box, CircularProgress, styled } from '@mui/material';

const Loader = () => {
  /* styled component starts */
  const LoaderContainer = styled(Box)({
    position: 'absolute',
    top: '50%',
    left: 'calc(50% - 140px)',
    transform: 'translate(-50%, -50%)',
  });
  /* styled component ends */

  return (
    <LoaderContainer>
      <CircularProgress color="primary" size={100} />
    </LoaderContainer>
  );
};

export default Loader;
