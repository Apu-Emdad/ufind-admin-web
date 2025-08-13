// prettier-ignore
import {
  Grid, Box, Button, TextField, IconButton, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody,
} from '@mui/material';
import { SearchOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { AdminDistrictService } from '..';
import { District } from 'src/shared/models/district.model';
import { Province } from 'src/shared/models/province.model';
import { useAccess } from 'src/layouts/acl';
import { ActionLinks } from 'src/components/action-links';
import { AdminCommonService as CommonService } from 'src/shared/services/common-service';

const DistrictListComponent = () => {
  const [districts, setDistricts] = useState<District[]>([]);
  const [provinces, setProvinces] = useState<Province[]>([]);
  // const [published, setPublished] = useState(districts.map(() => true));

  // const handlePublish = (index: number) => {
  //   const newPublished = [...published];
  //   newPublished[index] = !newPublished[index];
  //   setPublished(newPublished);
  // };

  const getDistricts = async () => {
    try {
      const response = await AdminDistrictService.get();
      setDistricts(response.data.data as District[]);
    } catch (error) {
      console.error('Error fetching districts:', error);
    }
  };

  const getProvinces = async () => {
    try {
      const response = await CommonService.province();
      setProvinces(response.data.data as Province[]);
    } catch (error) {
      console.error('Error fetching provinces:', error);
    }
  };

  const { acl } = useAccess();

  useEffect(() => {
    getDistricts();
    getProvinces();
  }, []);

  const handleDelete = async (id: number) => {
    try {
      const deleteDistrict = await AdminDistrictService.delete(id);
      if (deleteDistrict.status === 200) {
        getDistricts();
      }
    } catch (error) {
      console.error('Error deleting district:', error);
    }
  };

  const findProvinceName = (provinceId: number) => {
    const province = provinces.find((province) => province.id === provinceId);
    return province ? province.name : 'Unknown Province';
  };

  return (
    <Grid container spacing={2}>
      <Grid item md={10} xs={12}>
        <Box>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">District List</AdminTitle>
            <CreateSearchBox>
              {acl?.can_add ? (
                <Link to="./create">
                  <Button variant="contained">Create New District (+)</Button>
                </Link>
              ) : null}

              <TextField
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
          <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
            <TableContainer component={Paper}>
              <Table sx={{ minWidth: 350 }}>
                <TableHead>
                  <TableRow>
                    <TableCell sx={{ width: '30%' }}>
                      <b>Name</b>
                    </TableCell>
                    <TableCell sx={{ width: '20%' }}>
                      <b>Longitude</b>
                    </TableCell>
                    <TableCell sx={{ width: '20%' }}>
                      <b>Latitude</b>
                    </TableCell>
                    <TableCell sx={{ width: '10%' }}>
                      <b>Province</b>
                    </TableCell>
                    <TableCell align="center">
                      <b>Action</b>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {districts?.map((district, _index) => (
                    <TableRow key={district.id}>
                      <TableCell>{district.name}</TableCell>
                      <TableCell>{district.longitude}</TableCell>
                      <TableCell>{district.latitude}</TableCell>
                      <TableCell>{findProvinceName(district.geo_province_id)}</TableCell>
                      <TableCell align="center">
                        <ActionLinks item={district} handleDelete={handleDelete} />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
};

export default DistrictListComponent;
