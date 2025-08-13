import { Container, Grid } from '@mui/material';
import { GeneralAnalysis } from './components/general-analysis';

const Dashboard = () => {
  return (
    <Container maxWidth="xl">
      <Grid container>
        <Grid item md={12}>
          <GeneralAnalysis />
        </Grid>
      </Grid>
    </Container>
  );
};

export default Dashboard;
