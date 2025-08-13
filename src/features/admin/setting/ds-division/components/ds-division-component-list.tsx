import {
  Grid,
  Box,
  Button,
  TextField,
  IconButton,
  TableContainer,
  Paper,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';
import { SearchOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { AdminDsDivisionService } from '..';
import { DsDivision } from 'src/shared/models/ds-division.model';
import { Province } from 'src/shared/models/province.model';
import { District } from 'src/shared/models/district.model';
import { useAccess } from 'src/layouts/acl';
import { ActionLinks } from 'src/components/action-links';
import { AdminCommonService as CommonService } from 'src/shared/services/common-service';

const DsDivisionListComponent = () => {
  const [dsdivisions, setDsDivisions] = useState<DsDivision[]>([]);
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districtsMap, setDistrictsMap] = useState<{ [key: number]: District[] }>({});
  const [_published, setPublished] = useState<boolean[]>([]);

  // const handlePublish = (index: number) => {
  //   const newPublished = [...published];
  //   newPublished[index] = !newPublished[index];
  //   setPublished(newPublished);
  // };

  const getDsDivisions = async () => {
    try {
      const response = await AdminDsDivisionService.get();
      setDsDivisions(response?.data?.data as DsDivision[]);
      setPublished((response?.data?.data as DsDivision[]).map(() => true));
    } catch (error) {
      console.error('Error fetching DS divisions:', error);
    }
  };

  const getProvinces = async () => {
    try {
      const response = await CommonService.province();
      setProvinces(response?.data?.data as Province[]);
    } catch (error) {
      console.error('Error fetching provinces:', error);
    }
  };

  const getDistricts = async (provinceId: number) => {
    try {
      const response = await CommonService.district(provinceId);
      setDistrictsMap((prevState) => ({
        ...prevState,
        [provinceId]: response?.data?.data as District[],
      }));
    } catch (error) {
      console.error(`Error fetching districts for province ${provinceId}:`, error);
    }
  };

  const { acl } = useAccess();

  useEffect(() => {
    const fetchData = async () => {
      await getProvinces();
      await getDsDivisions();
    };

    fetchData();
  }, []);

  useEffect(() => {
    dsdivisions.forEach((ds_division) => {
      if (!districtsMap[ds_division?.geo_province_id]) {
        getDistricts(ds_division?.geo_province_id);
      }
    });
  }, [dsdivisions]);

  const handleDelete = async (id: number) => {
    try {
      const deleteDistrict = await AdminDsDivisionService.delete(id);
      if (deleteDistrict.status === 200) {
        getDsDivisions();
      }
    } catch (error) {
      console.error('Error deleting district:', error);
    }
  };

  const findProvinceName = (provinceId: number) => {
    const province = provinces?.find((province) => province?.id === provinceId);
    return province ? province.name : 'Unknown Province';
  };

  const findDistrictName = (provinceId: number, districtId: number) => {
    const districts = districtsMap[provinceId];
    if (!districts) {
      return 'Unknown District';
    }
    const district = districts?.find((district) => district?.id === districtId);
    return district ? district.name : 'Unknown District';
  };

  return (
    <Grid container spacing={2}>
      <Grid item md={10} xs={12}>
        <Box>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">DS Division List</AdminTitle>
            <CreateSearchBox>
              {acl?.can_add ? (
                <Link to="./create">
                  <Button variant="contained">Create New DS Division (+)</Button>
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
                    <TableCell sx={{ width: '20%' }}>
                      <b>Name</b>
                    </TableCell>
                    <TableCell sx={{ width: '15%' }}>
                      <b>Longitude</b>
                    </TableCell>
                    <TableCell sx={{ width: '15%' }}>
                      <b>Latitude</b>
                    </TableCell>
                    <TableCell sx={{ width: '10%' }}>
                      <b>Province</b>
                    </TableCell>
                    <TableCell sx={{ width: '10%' }}>
                      <b>District</b>
                    </TableCell>
                    <TableCell align="center">
                      <b>Action</b>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {dsdivisions?.map((ds_division, _index) => (
                    <TableRow key={ds_division.id}>
                      <TableCell>{ds_division.name}</TableCell>
                      <TableCell>{ds_division.longitude}</TableCell>
                      <TableCell>{ds_division.latitude}</TableCell>
                      <TableCell>{findProvinceName(ds_division.geo_province_id)}</TableCell>
                      <TableCell>
                        {findDistrictName(ds_division.geo_province_id, ds_division.geo_district_id)}
                      </TableCell>
                      <TableCell align="center">
                        <ActionLinks item={ds_division} handleDelete={handleDelete} />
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

export default DsDivisionListComponent;
