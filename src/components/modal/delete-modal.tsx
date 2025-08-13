import { Button, Modal } from '@mui/material';
import { ModalContainer, ModalButtonContainer } from './modal-styled';

type DeleteModalProps = {
  open: boolean;
  name: string;
  handleClose: () => void;
  confirmDelete: () => void;
};

const DeleteModal = ({ open, handleClose, confirmDelete, name }: DeleteModalProps) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <ModalContainer>
        <h2>Confirm Delete</h2>
        <p>
          Are you sure you want to delete <b>{name ? name : 'this item'}</b>?
        </p>
        <ModalButtonContainer>
          <Button variant="contained" color="error" onClick={confirmDelete}>
            Delete
          </Button>
          <Button variant="outlined" onClick={handleClose}>
            Cancel
          </Button>
        </ModalButtonContainer>
      </ModalContainer>
    </Modal>
  );
};

export default DeleteModal;
