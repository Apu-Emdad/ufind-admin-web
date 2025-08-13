// prettier-ignore
import {
  Grid, Box, IconButton,
  Container,
} from '@mui/material';
import { SearchOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { AdminProvinceService } from '..';
import { Province } from 'src/shared/models/province.model';
import { useAccess } from 'src/layouts/acl';
import { UCreateSaveBtn, USearchInputFiled } from 'src/components/u-commons';
import { NoDataFound } from 'src/components/no-data-found';
import ProvinceTable from './province-table';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';

const ProvinceListComponent = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  // const [published, setPublished] = useState(provinces.map(() => true));

  // const handlePublish = (index: number) => {
  //   const newPublished = [...published];
  //   newPublished[index] = !newPublished[index];
  //   setPublished(newPublished);
  // };

  const getProvinces = async () => {
    const response = await AdminProvinceService.get();
    setProvinces(response.data.data as Province[]);
  };

  const { acl } = useAccess();

  useEffect(() => {
    getProvinces();
  }, []);

  const handleDelete = async (id: number) => {
    const deleteProvince = await AdminProvinceService.delete(id);
    if (deleteProvince.status === 200) {
      getProvinces();
    }
  };

  const headCells: HeadCell[] = [
    {
      id: 'sn',
      numeric: true,
      disablePadding: true,
      label: 'SN',
    },
    {
      id: 'name',
      numeric: true,
      disablePadding: false,
      label: 'Name',
    },
    {
      id: 'longitude',
      numeric: true,
      disablePadding: false,
      label: 'Longitude',
    },
    {
      id: 'latitude',
      numeric: true,
      disablePadding: false,
      label: 'Latitude',
    },
    {
      id: 'action',
      numeric: true,
      disablePadding: false,
      label: 'Action',
    },
  ];

  return (
    <>
      <Container>
        <Grid container spacing={2}>
          <Grid item md={12} xs={12}>
            <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between', columnGap: '10px' }}>
              <AdminTitle variant="h5"></AdminTitle>
              <CreateSearchBox>
                {acl?.can_add ? (
                  <Link to="./create">
                    <UCreateSaveBtn variant="contained">Create New Province</UCreateSaveBtn>
                  </Link>
                ) : null}

                <USearchInputFiled
                  variant="outlined"
                  placeholder="Search..."
                  InputProps={{
                    endAdornment: (
                      <IconButton>
                        <SearchOutlined />
                      </IconButton>
                    ),
                  }}
                />
              </CreateSearchBox>
            </AdminTitleContainer>
          </Grid>

          <Grid item md={12} xs={12}>
            <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
              {provinces?.length > 0 ? (
                <>
                  {provinces?.length > 0 ? (
                    <UDataTable title="Province List" headerCells={headCells} tableData={provinces}>
                      <ProvinceTable handleDelete={handleDelete} />
                    </UDataTable>
                  ) : null}
                </>
              ) : (
                <NoDataFound listTitle="Provinces List" />
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default ProvinceListComponent;
