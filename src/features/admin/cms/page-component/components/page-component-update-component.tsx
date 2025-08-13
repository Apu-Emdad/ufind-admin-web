import { Grid, Box, Typography, TextField, Button } from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { FormGridItem } from 'src/components/form-grid-item/form-grid-item';
import { AdminPageComponentService } from '..';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import Loader from 'src/components/loader/loader';
import { PageComponent } from 'src/shared/models/page-component.model';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';

const PageComponentUpdateComponent = () => {
  const [pageComponent, setPageComponent] = useState<PageComponent>({} as PageComponent);
  const id = Number(useParams().id);
  const loading = useSelector((state: RootState) => state.global.loading);
  const { control: _, register, handleSubmit, reset } = useForm<PageComponent>();
  const navigateToACL = useNavigateToACL();

  const getPageComponent = async (id: number) => {
    const response = await AdminPageComponentService.findOne(id);
    const response_data = response.data.data as PageComponent;
    reset(response_data);
    setPageComponent(response_data as PageComponent);
  };

  useEffect(() => {
    if (id) {
      getPageComponent(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* ++++ Implementing React-Hook-Form starts ++++ */
  const onSubmit: SubmitHandler<PageComponent> = async (data) => {
    const payload = { ...data, attribute: {}, is_active: true, is_deleted: false };
    let response: any = {};
    if (id) {
      response = await AdminPageComponentService.update(id, payload);
    } else {
      payload.is_active = true;
      response = await AdminPageComponentService.create(payload);
    }
    if (response.config?.method?.toUpperCase() === 'PUT' || response.config?.method?.toUpperCase() === 'POST') {
      reset();
      navigateToACL();
    }
  };
  /* ---- Implementing React-Hook-Form ends ---- */

  if (loading) {
    return <Loader />;
  }
  return (
    <Grid container spacing={2}>
      <Grid item md={8} xs={12}>
        <Box>
          <AdminTitleContainer>
            <AdminTitle variant="h5">{id ? 'edit' : 'create'} PAGE COMPONENT</AdminTitle>
          </AdminTitleContainer>
          {/*++++ Inputs start ++++*/}
          <form action="" onSubmit={handleSubmit(onSubmit)}>
            <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
              {/* ++++ Title Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Name
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="Name"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    defaultValue={pageComponent?.name || ''}
                    required
                    {...register('name')}
                  />
                </Grid>
              </Grid>
              {/* ---- Title ends ---- */}
              {/* ++++ Description Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Description
                  </Typography>
                </FormGridItem>
                <Grid item xs={8}>
                  <TextField
                    label="Description"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    defaultValue={pageComponent?.description || ''}
                    {...register('description')}
                  />
                </Grid>
              </Grid>
              {/* ---- Description ends ---- */}
              {/* Save Button Starts */}
              <Box sx={{ display: 'flex', justifyContent: 'flex-start' }}>
                <Button type="submit" variant="contained">
                  Save
                </Button>
              </Box>
              {/* Save Button Ends */}
            </Box>
          </form>
          {/*---- Inputs end ----*/}
        </Box>
      </Grid>
    </Grid>
  );
};

export default PageComponentUpdateComponent;
