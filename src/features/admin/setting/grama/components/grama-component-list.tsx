// prettier-ignore
import {
  Grid, Box, Button, TextField, IconButton, TableContainer, Paper, Table, TableHead, TableRow, TableCell, TableBody,
} from '@mui/material';
import { SearchOutlined } from '@mui/icons-material';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminTitle, AdminTitleContainer, CreateSearchBox } from 'src/components/admin-title-box';
import { AdminGramaService } from '..';
import { Grama } from 'src/shared/models/grama.model';
import { DsDivision } from 'src/shared/models/ds-division.model';
import { Province } from 'src/shared/models/province.model';
import { District } from 'src/shared/models/district.model';
import { useAccess } from 'src/layouts/acl';
import { ActionLinks } from 'src/components/action-links';
import { AdminCommonService as CommonService } from 'src/shared/services/common-service';

const GramaListComponent = () => {
  const [provinces, setProvinces] = useState<Province[]>([]);
  const [districtsMap, setDistrictsMap] = useState<{ [key: number]: District[] }>([]);
  const [dsDivisionsMap, setDsDivisionsMap] = useState<{ [key: number]: DsDivision[] }>([]);
  const [gramas, setGramas] = useState<Grama[]>([]);
  const [_published, setPublished] = useState<boolean[]>([]);

  // const handlePublish = (index: number) => {
  //   const newPublished = [...published];
  //   newPublished[index] = !newPublished[index];
  //   setPublished(newPublished);
  // };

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

  const getDsDivisions = async (districtId: number, provinceId: number) => {
    try {
      const response = await CommonService.dsdivision(districtId, provinceId);
      setDsDivisionsMap((prevState) => ({
        ...prevState,
        [districtId]: response?.data?.data as DsDivision[],
      }));
    } catch (error) {
      console.error(`Error fetching DS divisions for district ${districtId} and province ${provinceId}:`, error);
    }
  };

  const getGramas = async () => {
    try {
      const response = await AdminGramaService.get();
      setGramas(response?.data?.data as Grama[]);
      setPublished((response?.data?.data as Grama[]).map(() => true));
    } catch (error) {
      console.error('Error fetching gramas:', error);
    }
  };

  const { acl } = useAccess();

  useEffect(() => {
    const fetchData = async () => {
      await getProvinces();
      await getGramas();
    };

    fetchData();
  }, []);

  useEffect(() => {
    gramas.forEach((grama) => {
      if (!districtsMap[grama.geo_province_id]) {
        getDistricts(grama.geo_province_id);
      }
    });
  }, [gramas]);

  useEffect(() => {
    gramas.forEach((grama) => {
      if (districtsMap[grama.geo_province_id]) {
        const district = districtsMap[grama.geo_province_id].find((d) => d.id === grama.geo_district_id);
        if (district && !dsDivisionsMap[grama.geo_district_id]) {
          getDsDivisions(grama.geo_district_id, grama.geo_province_id);
        }
      }
    });
  }, [districtsMap]);

  const handleDelete = async (id: number) => {
    try {
      const deleteGrama = await AdminGramaService.delete(id);
      if (deleteGrama.status === 200) {
        getGramas();
      }
    } catch (error) {
      console.error('Error deleting grama:', error);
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
    const district = districts.find((district) => district.id === districtId);
    return district ? district.name : 'Unknown District';
  };

  const findDsDivisionName = (districtId: number, dsDivisionId: number) => {
    const dsDivisions = dsDivisionsMap[districtId];
    if (!dsDivisions) {
      return 'Unknown DS Division';
    }
    const dsDivision = dsDivisions.find((dsDivision) => dsDivision.id === dsDivisionId);
    return dsDivision ? dsDivision.name : 'Unknown DS Division';
  };

  return (
    <Grid container spacing={2}>
      <Grid item md={10} xs={12}>
        <Box>
          <AdminTitleContainer sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <AdminTitle variant="h5">Grama List</AdminTitle>
            <CreateSearchBox>
              {acl?.can_add ? (
                <Link to="./create">
                  <Button variant="contained">Create New Grama (+)</Button>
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
                    <TableCell sx={{ width: '15%' }}>
                      <b>DS Division</b>
                    </TableCell>
                    <TableCell align="center">
                      <b>Action</b>
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {gramas?.map((grama, _index) => (
                    <TableRow key={grama.id}>
                      <TableCell>{grama.name}</TableCell>
                      <TableCell>{grama.longitude}</TableCell>
                      <TableCell>{grama.latitude}</TableCell>
                      <TableCell>{findProvinceName(grama.geo_province_id)}</TableCell>
                      <TableCell>{findDistrictName(grama.geo_province_id, grama.geo_district_id)}</TableCell>
                      <TableCell>{findDsDivisionName(grama.geo_district_id, grama.geo_ds_division_id)}</TableCell>
                      <TableCell align="center">
                        <ActionLinks item={grama} handleDelete={handleDelete} />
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

export default GramaListComponent;
