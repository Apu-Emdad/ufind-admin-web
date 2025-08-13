import { useNavigate } from 'react-router-dom';
import { styled } from '@mui/material';

import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';

import { UCreateSaveBtn } from '../u-commons';

type IProps = {
  URL: string;
};

export function BackButton({ URL = '/admin' }: IProps) {
  const navigate = useNavigate();

  const returnBack = () => {
    navigate(`${URL}`);
  };

  const ReturnBtn = styled(UCreateSaveBtn)`
    width: 50px !important;
    min-width: 50px;
    height: 50px;
    border-radius: 50%;
    display: grid;
    place-items: center;

    .MuiSvgIcon-root {
      margin-left: 5px;
    }
  `;

  return (
    <ReturnBtn onClick={returnBack}>
      <ArrowBackIosIcon />
    </ReturnBtn>
  );
}
