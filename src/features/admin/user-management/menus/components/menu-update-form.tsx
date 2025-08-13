import { ChangeEvent, useEffect, useState } from 'react';
//prettier-ignore
import { Box, Button, Checkbox, FormControlLabel, Grid, MenuItem,  Switch, TextField, Typography, styled, } from '@mui/material';
import { useForm, SubmitHandler } from 'react-hook-form';
import { AdminTitle, AdminTitleContainer } from 'src/components/admin-title-box';
import { CancelOutlined } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { AppDispatch, RootState } from 'src/redux';
import { menuActions } from 'src/redux/store/menu/menu-actions';
import { Menu } from 'src/shared/models/menu.model';
import { IPermission, Permission } from 'src/shared/models/permission.model';
import { useNavigateToACL } from 'src/hooks/use-navigate-to-acl';
import { useMenuContext } from '../context/menu-context';
import { CloseButton } from './menu-styled';

const MenuUpdateForm = () => {
  /* ++++ styled components start ++++ */
  const FormGridItem = styled(Grid)`
    display: flex;
    align-items: center;
  `;
  /* ---- styled components end ---- */

  const { parent, setParent, menu, id, showParent, setShowParent } = useMenuContext();
  const [menuPermissions, setMenuPermissions] = useState<IPermission[]>([] as IPermission[]);
  const [updatedPermissions, setUpdatedPermissions] = useState<Permission[]>([] as Permission[]);
  const permissions = useSelector((state: RootState) => state.permissionTypes.list) as Permission[];
  const [isMenu, setIsMenu] = useState<boolean | any>(menu?.is_menu);
  const dispatch = useDispatch<AppDispatch>();
  const { register, handleSubmit, reset } = useForm<Menu>();
  const navigateToACL = useNavigateToACL();

  useEffect(() => {
    if (menu.id) {
      setMenuPermissions(menu?.permissions ? JSON.parse(menu.permissions) : []);
    }
  }, [menu]);

  useEffect(() => {
    const APIPermissions = permissions.map((permission) => {
      const status = menuPermissions.some((menuPermission) => menuPermission.key === permission.key);
      return { ...permission, status };
    });
    setUpdatedPermissions(APIPermissions);

    reset({ ...menu, ...APIPermissions });
  }, [menu, menuPermissions, permissions, reset]);

  const handlePermission = (checked: boolean, index: number) => {
    const permissions: any = [...updatedPermissions];
    permissions[index].status = checked;
    setUpdatedPermissions(permissions);
  };

  /* ++++ Implementing React-Hook-Form starts ++++ */
  const onSubmit: SubmitHandler<Menu> = async (data) => {
    const permissions: any = [...updatedPermissions];
    const filteredPermissions: IPermission[] = permissions.reduce((acc: IPermission[], permission: any) => {
      if (permission.status === true) {
        acc.push({ key: permission.key, name: permission.name });
      }
      return acc;
    }, []);

    const newData = {
      id: menu.id,
      ...data,
      parent_id: 'id' in parent ? parent.id : (null as unknown as number),
      permissions: JSON.stringify(filteredPermissions),
      is_active: true,
      is_deleted: false,
    };

    let response: any;

    if (id) {
      response = await dispatch(menuActions.update(id, newData));
    } else {
      response = await dispatch(menuActions.create(newData));
    }

    if (response.meta.requestStatus === 'fulfilled') {
      setParent({} as Menu);
      setIsMenu(true);
      setUpdatedPermissions([]);
      reset();
      navigateToACL();
    }
  };
  /* ---- Implementing React-Hook-Form ends ---- */

  /* ++++ handling parent input starts ++++ */
  const handleClearParent = () => {
    setParent({ ...parent, name: '', id: null } as unknown as Menu);
  };
  /* ---- handling parent input ends ---- */

  const icons = [
    {
      icon: 'icon-home',
      value: 'home',
    },
    {
      icon: 'icon-menu',
      value: 'menu',
    },

    {
      icon: 'icon-staff',
      value: 'staff',
    },
  ];

  return (
    <Box>
      <AdminTitleContainer>
        <AdminTitle variant="h5">{menu.id ? 'Edit' : 'Create'} MENU</AdminTitle>
      </AdminTitleContainer>
      {/*++++ Inputs start ++++*/}
      <form action="" onSubmit={handleSubmit(onSubmit)}>
        <Box sx={{ p: 2, backgroundColor: '#fafafa' }}>
          {/*++++ Parent starts ++++*/}
          <Grid container sx={{ my: 1 }}>
            <FormGridItem item xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                Parent
              </Typography>
            </FormGridItem>
            <Grid item xs={8}>
              <TextField
                id="outlined-basic"
                disabled
                value={parent?.name}
                variant="outlined"
                sx={{ width: '100%' }}
                placeholder="Press Select to select parent"
                InputProps={{
                  endAdornment: (
                    <>
                      {parent.name && (
                        <CloseButton onClick={handleClearParent}>
                          <CancelOutlined />
                        </CloseButton>
                      )}
                      <Button variant="contained" onClick={() => setShowParent(!showParent)}>
                        {showParent ? 'Close' : 'Move'}
                      </Button>
                    </>
                  ),
                }}
              />
            </Grid>
          </Grid>
          {/*---- parent ends ----*/}
          {/* ++++ Title Starts ++++ */}
          <Grid container sx={{ my: 1 }}>
            <FormGridItem item xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                Name
              </Typography>
            </FormGridItem>
            <Grid item xs={8}>
              <TextField label="Name" variant="outlined" sx={{ width: '100%' }} {...register('name')} />
            </Grid>
          </Grid>
          {/* ---- Title ends ---- */}
          {/* ++++ End Point Starts ++++ */}
          <Grid container sx={{ my: 1 }}>
            <FormGridItem item xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                End Point
              </Typography>
            </FormGridItem>
            <Grid item xs={8}>
              <TextField
                id="outlined-basic"
                label="End Point"
                variant="outlined"
                sx={{ width: '100%' }}
                {...register('end_point')}
              />
            </Grid>
          </Grid>
          {/* ---- End Point ends ---- */}
          {/* ++++ Router Link Starts ++++ */}
          <Grid container sx={{ my: 1 }}>
            <FormGridItem item xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                Router Link
              </Typography>
            </FormGridItem>
            <Grid item xs={8}>
              <TextField
                id="outlined-basic"
                label="Router Link"
                variant="outlined"
                sx={{ width: '100%' }}
                {...register('router_link')}
              />
            </Grid>
          </Grid>
          {/* ---- Router Link ends ---- */}
          {/* ++++ Position Starts ++++ */}
          <Grid container sx={{ my: 1 }}>
            <FormGridItem item xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                Position
              </Typography>
            </FormGridItem>
            <Grid item xs={8}>
              <TextField
                id="outlined-basic"
                label="Position"
                variant="outlined"
                sx={{ width: '100%' }}
                {...register('position')}
                type="number"
              />
            </Grid>
          </Grid>
          {/* ---- Position ends ---- */}
          {/* ++++ Icon Starts ++++ */}
          <Grid container sx={{ my: 1 }}>
            <FormGridItem item xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                Icon
              </Typography>
            </FormGridItem>
            <Grid item xs={8}>
              <TextField
                id="outlined-basic"
                label="Icon"
                variant="outlined"
                sx={{ width: '100%' }}
                select
                {...register('icon')}
              >
                {icons.map((icon) => (
                  <MenuItem key={icon.icon} value={icon.icon}>
                    {icon.icon}
                  </MenuItem>
                ))}
              </TextField>
            </Grid>
          </Grid>
          {/* ---- Icon ends ---- */}
          {/* ++++ IsMenu Starts ++++ */}
          <Grid container sx={{ my: 1 }}>
            <FormGridItem item xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                Is Menu
              </Typography>
            </FormGridItem>
            <Grid item xs={8}>
              <Switch checked={isMenu} onClick={() => setIsMenu(!isMenu)} {...register('is_menu')} />
            </Grid>
          </Grid>
          {/* ---- IsMenu ends ---- */}
          {/* ++++ Api Permission Starts ++++ */}
          <Grid container sx={{ my: 1 }}>
            <Grid item sx={{ alignItems: 'start', justifyContent: 'start' }} xs={4}>
              <Typography variant="body1" sx={{ fontWeight: 'bold', mt: '10px' }}>
                Api Permission
              </Typography>
            </Grid>
            <Grid item xs={8}>
              {updatedPermissions.map((permission: any, index) => (
                <Box key={permission.key}>
                  <FormControlLabel
                    control={<Checkbox />}
                    label={permission.name}
                    checked={permission.status}
                    onChange={(event: ChangeEvent<unknown>) =>
                      handlePermission((event.target as HTMLInputElement).checked, index)
                    }
                  />

                  <br />
                </Box>
              ))}
            </Grid>
          </Grid>
          {/* ---- Api Permission ends ---- */}
          {/* Save Button Starts */}
          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Button type="submit" variant="contained">
              Save
            </Button>
          </Box>
          {/* Save Button Ends */}
        </Box>
      </form>
      {/*---- Inputs end ----*/}
    </Box>
  );
};

export default MenuUpdateForm;
