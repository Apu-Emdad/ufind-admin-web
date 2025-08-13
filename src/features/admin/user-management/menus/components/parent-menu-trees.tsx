import { Box, Modal } from '@mui/material';
import { TreeItem, TreeView } from '@mui/x-tree-view';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { AdminTitle } from 'src/components/admin-title-box';
import { useDispatch, useSelector } from 'react-redux';
import { menuActions } from 'src/redux/store/menu/menu-actions';
import { AppDispatch } from 'src/redux';
import { RootState } from 'src/redux';
import { useEffect, useState } from 'react';
import { useMenuTree } from 'src/hooks/use-menu-tree';
import { Menu } from 'src/shared/models/menu.model';
import { useParams } from 'react-router-dom';
import { useMenuContext } from '../context/menu-context';
import { setErrorMessage } from 'src/redux/store/global';
import { CloseButton, ParentModalContainer, ParentModalTitleContainer, ParentTreeContainer } from './menu-styled';
import { CancelOutlined } from '@mui/icons-material';

type ParenMenuTreeProps = {
  data: Menu;
};

const ParentMenuTrees = () => {
  const { id } = useParams();
  const { parent, setParent, showParent, setShowParent } = useMenuContext();
  const dispatch = useDispatch<AppDispatch>();
  const { list } = useSelector((state: RootState) => state.menus);
  const createMenuTree = useMenuTree(list as Menu[]);
  const [parentIds, setParentIds] = useState<string[]>([]);
  const { tree: data, mapChildrenToParent } = createMenuTree;

  useEffect(() => {
    dispatch(menuActions.getList());
  }, [dispatch]);

  const updateParent = (parentMenu: Menu) => {
    if (parentMenu.id === Number(id)) {
      dispatch(setErrorMessage('invalid parent'));
      return;
    }
    setParent(parentMenu);
  };

  useEffect(() => {
    if (parent.id) {
      const parentIdsArray: string[] = [parent.id.toString()];

      const findParentIds = (id: number) => {
        const parentId = mapChildrenToParent.get(id);
        if (parentId) {
          parentIdsArray.push(parentId.toString());
          findParentIds(parentId);
        }
      };

      findParentIds(parent.id);
      setParentIds(parentIdsArray);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [parent.id]);

  const ParentMenuTree = ({ data }: ParenMenuTreeProps) => {
    const renderTree = (nodes: Menu | any) => {
      return (
        <Box
          key={nodes?.id}
          sx={{
            display: 'flex',
          }}
        >
          <TreeItem
            nodeId={nodes?.id?.toString() as string}
            onClick={() => updateParent(nodes)}
            label={<>{nodes?.name}</>}
            sx={{
              paddingTop: '6px',
              width: '100%',
              '& > div:first-of-type': {
                backgroundColor: nodes.id === parent?.id ? '#1976d299' : undefined,
              },
            }}
          >
            {nodes.children.length > 0 ? nodes.children.map((node: any) => renderTree(node)) : null}
          </TreeItem>
        </Box>
      );
    };
    return renderTree(data);
  };

  return (
    <>
      <Modal open={showParent} onClose={() => setShowParent(false)}>
        <ParentModalContainer>
          <ParentModalTitleContainer>
            <AdminTitle variant="h5">Select Parent</AdminTitle>
            <CloseButton onClick={() => setShowParent(false)}>
              <CancelOutlined />
            </CloseButton>
          </ParentModalTitleContainer>
          <ParentTreeContainer>
            {/*++++ Menu List starts ++++*/}
            <TreeView
              defaultExpandIcon={<ChevronRightIcon sx={{ fontSize: '1.5rem !important' }} />}
              defaultCollapseIcon={<ExpandMoreIcon sx={{ fontSize: '1.5rem !important' }} />}
              defaultExpanded={parentIds}
            >
              {data.map((value) => (
                <ParentMenuTree key={value.id} data={value} />
              ))}
            </TreeView>
            {/*---- Menu List ends ----*/}
          </ParentTreeContainer>
        </ParentModalContainer>
      </Modal>
    </>
  );
};

export default ParentMenuTrees;
