import { useState, useEffect } from 'react';
import { Menu } from 'src/shared/models/menu.model';
import { Box, Grid } from '@mui/material';

import { useParams } from 'react-router-dom';
import { ParentMenuTrees, MenuUpdateForm } from './index';
import { AdminMenuService } from '..';
import ErrorDialog from 'src/components/error-dialog/error-dialog';
import Loader from 'src/components/loader/loader';
import { useDispatch } from 'react-redux';
import { permissionTypeActions } from 'src/redux/store/permission-types/permission-type-actions';
import { MenuContext } from '../context/menu-context';

const MenuUpdateComponent = () => {
  const [parent, setParent] = useState<Menu>({} as Menu);
  const [menu, setMenu] = useState<Menu>({} as Menu);
  const [showParent, setShowParent] = useState<boolean>(false);
  const id = Number(useParams().id);
  const dispatch = useDispatch<any>();

  /* ++++ FETCHING SINGLE MENU FROM REDUX STARTS ++++ */
  useEffect(() => {
    dispatch(permissionTypeActions.getList());
  }, [dispatch]);

  const findMenu = async (id: number) => {
    const response = await AdminMenuService.findOne(id);
    const response_data = response.data.data as Menu;
    setMenu(response_data as Menu);
  };

  const findParent = async (id: number) => {
    const response = await AdminMenuService.findOne(id);
    const response_data = response.data.data as Menu;
    setParent(response_data as Menu);
  };

  useEffect(() => {
    if (id) {
      findMenu(id);
    }
  }, [id]);

  useEffect(() => {
    if (menu?.parent_id) {
      findParent(menu.parent_id);
    }
  }, [menu]);

  if (id && !menu?.id) {
    return <Loader />;
  }

  /* ---- FETCHING SINGLE MENU FROM REDUX ENDS  ---- */
  return (
    <MenuContext.Provider value={{ parent, setParent, menu, setMenu, id, showParent, setShowParent }}>
      <Box sx={{ p: 1 }}>
        <Grid container spacing={2}>
          {/*++++ content left starts ++++*/}
          <Grid item md={7} xs={12}>
            <MenuUpdateForm />
          </Grid>

          {/*----content left ends ----*/}
          <Grid item md={5} xs={12}>
            <ParentMenuTrees />
          </Grid>
          {/*++++ content right starts ++++*/}
        </Grid>
        {/*----content left ends ----*/}
        <ErrorDialog />
      </Box>
    </MenuContext.Provider>
  );
};

export default MenuUpdateComponent;
