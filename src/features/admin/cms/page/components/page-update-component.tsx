import { Grid, Box, Typography, TextField, Button } from '@mui/material';
import { useForm, SubmitHandler, Controller } from 'react-hook-form';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import Loader from 'src/components/loader/loader';
import { AdminTitleContainer } from 'src/components/admin-title-box/admin-title-container';
import { FormGridItem } from 'src/components/form-grid-item/form-grid-item';
import { AdminTitle } from 'src/components/admin-title-box/admin-title';
import { Select, SelectWrapper } from 'src/components/select';
import { TinymceEditor } from 'src/components/tiny-mce-editor';
import { AdminPageService } from '..';
import { AdminCategoryService } from '../../category';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';
import { Category } from 'src/shared/models/category.model';
import { Page } from 'src/shared/models/page.model';

const PageUpdateComponent = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [content, setContent] = useState<any>('');
  const id = Number(useParams().id);
  const loading = useSelector((state: RootState) => state.global.loading);
  const { control, register, handleSubmit, reset } = useForm<Page>();
  const navigateToACL = useNavigateToACL();

  const getCategories = async () => {
    const response = await AdminCategoryService.get();
    setCategories(response.data.data as Category[]);
  };

  const getPage = async (id: number) => {
    const response = await AdminPageService.findOne(id);
    const response_data = response.data.data as Page;
    reset(response_data);
    setContent(response_data?.description);
  };

  useEffect(() => {
    getCategories();
    if (id) {
      getPage(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onSubmit: SubmitHandler<Page> = async (data) => {
    const payload = { ...data, attribute: {} };
    let response: any = {};
    if (id) {
      response = await AdminPageService.update(id, payload);
    } else {
      payload.is_active = true;
      response = await AdminPageService.create(payload);
    }
    if (response.config?.method?.toUpperCase() === 'PUT' || response.config?.method?.toUpperCase() === 'POST') {
      reset();
      navigateToACL();
    }
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <Grid container spacing={1}>
      <Grid item md={8} xs={12}>
        <Box>
          <AdminTitleContainer>
            <AdminTitle variant="h5">{id ? 'edit' : 'create'} PAGE</AdminTitle>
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
                <Grid item xs={12}>
                  <TextField label="Name" variant="outlined" sx={{ width: '100%' }} {...register('name')} required />
                </Grid>
              </Grid>
              {/* ---- Title ends ---- */}
              {/* ++++ Sub-title Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Sub-Title
                  </Typography>
                </FormGridItem>
                <Grid item xs={12}>
                  <TextField
                    label="Sub-Title"
                    variant="outlined"
                    sx={{ width: '100%' }}
                    {...register('sub_title')}
                    required
                  />
                </Grid>
              </Grid>
              {/* ---- sub-title ends ---- */}
              {/* ++++ Category Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Category
                  </Typography>
                </FormGridItem>
                <Grid item xs={12}>
                  <SelectWrapper>
                    <Controller
                      control={control}
                      name="page_category_id"
                      render={({ field: { onChange, value } }) => (
                        <Select
                          needsTranslation={true}
                          value={value}
                          onChange={onChange}
                          label={'Category'}
                          id="category_id-label"
                          listItems={categories}
                        />
                      )}
                    />
                  </SelectWrapper>
                </Grid>
              </Grid>
              {/* ---- Category ends ---- */}
              {/* ++++ Description Starts ++++ */}
              <Grid container sx={{ my: 1 }}>
                <FormGridItem item xs={4}>
                  <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                    Description
                  </Typography>
                </FormGridItem>
                <Grid item xs={12}>
                  <Controller
                    control={control}
                    name="description"
                    render={({ field: { onChange } }) => <TinymceEditor onChange={onChange} content={content} />}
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
      <Grid item md={4} xs={12}>
        <div>Right Content</div>
      </Grid>
    </Grid>
  );
};

export default PageUpdateComponent;
