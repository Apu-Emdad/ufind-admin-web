import { Modal } from '@mui/material';
import { ModalContainer } from './modal-styled';

type DeleteModalProps = {
  open: boolean;
  handleClose: () => void;
  children?: React.ReactNode;
};

const UpdateModal = ({ open, handleClose, children }: DeleteModalProps) => {
  return (
    <Modal open={open} onClose={handleClose}>
      <ModalContainer>{children}</ModalContainer>
    </Modal>
  );
};

export default UpdateModal;
