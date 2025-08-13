import { Box, Button, MenuItem, Modal, Select, styled, TableRow, TextareaAutosize, Typography } from '@mui/material';
import { useRef } from 'react';
import { UCreateFieldSection, UCreateSelectFormControl } from 'src/components/u-commons';
import UDataTable from 'src/components/u-data-table';
import { UTableCell } from 'src/components/u-data-table/component/styled';
import { UCreateFieldSectionTextArea } from './hh-approval-member-details';
import ClearIcon from '@mui/icons-material/Clear';
import { HeadCell } from 'src/shared/models/u-data-table.model';
import { UseFormRegister } from 'react-hook-form';
import { FIELD_TYPES, FIELDNAMETYPE, IFormInput } from '../utils/hh-info-types';

type IPros = {
  openCompareModal: boolean;
  handleCompareClose: () => void;
  changeCurrentSelectedLanguage: (lang: string) => void;
  handleApproval?: any;
  register: UseFormRegister<IFormInput>;
  currentSelectedLanguage: string;
  updatedInfoKeyList: any;
  getDropdownOptionValues: any;
  updatedInfoDataKeyName: any;
  memberInfoData: any;
  memberInfoApplyData: any;
  popupModalData: any;
};

const compareTableheadCells: HeadCell[] = [
  {
    id: 'sn',
    numeric: true,
    disablePadding: true,
    label: 'SN',
  },
  {
    id: 'member_name',
    numeric: true,
    disablePadding: false,
    label: 'Field Name',
  },
  {
    id: 'previous_data',
    numeric: true,
    disablePadding: false,
    label: 'Previous Data',
  },
  {
    id: 'updated_info',
    numeric: true,
    disablePadding: false,
    label: 'Updated Data',
  },
];

export const HHInfoModal = ({
  openCompareModal,
  handleCompareClose,
  handleApproval,
  changeCurrentSelectedLanguage,
  currentSelectedLanguage,
  updatedInfoKeyList,
  getDropdownOptionValues,
  updatedInfoDataKeyName,
  memberInfoData,
  memberInfoApplyData,
  register,
  popupModalData,
}: IPros) => {
  const commentRef = useRef<HTMLDivElement>(null);

  const handleScrollToComment = () => {
    commentRef?.current && commentRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <Modal
      open={openCompareModal}
      onClose={handleCompareClose}
      aria-labelledby="modal-modal-title"
      aria-describedby="modal-modal-description"
    >
      <Box sx={popupModalStyle}>
        <PopupHeaderBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box>
            <Button
              onClick={() =>
                handleApproval(true, popupModalData?.id, updatedInfoDataKeyName as string as FIELDNAMETYPE)
              }
              autoFocus
            >
              Approve
            </Button>
            <Button onClick={handleScrollToComment}>Comment</Button>
          </Box>
          <ClearIcon sx={{ color: '#FFF', cursor: 'pointer' }} onClick={handleCompareClose} />
        </PopupHeaderBox>
        <Box sx={{ padding: '20px' }}>
          <UCreateFieldSection>
            <label htmlFor="">Language</label>
            <UCreateSelectFormControl fullWidth>
              <Select
                labelId="demo-simple-select-label"
                id="demo-simple-select"
                value={currentSelectedLanguage}
                label="language"
                onChange={(event) => changeCurrentSelectedLanguage(event.target.value)}
              >
                <MenuItem key={'en'} value={'en'}>
                  English
                </MenuItem>
                <MenuItem key={'ta'} value={'ta'}>
                  Tamil
                </MenuItem>
                <MenuItem key={'si'} value={'si'}>
                  Sinhala
                </MenuItem>
              </Select>
            </UCreateSelectFormControl>
          </UCreateFieldSection>

          <UDataTable title="HH Update Member List" headerCells={compareTableheadCells} tableData={[]}>
            {Object.entries(updatedInfoKeyList).length > 0 &&
              Object.entries(updatedInfoKeyList).map(([key, value]: any, index: number) =>
                key === 'beneficiary_uuid' || key === 'name' ? null : (
                  <TableRow key={`${key}_${value}_${index}`}>
                    <UTableCell align="center">{index + 1}</UTableCell>
                    <UTableCell align="center">
                      {getDropdownOptionValues(currentSelectedLanguage, value, [], null, FIELD_TYPES.TITLE)}
                    </UTableCell>
                    <UTableCell align="center">
                      {/* Previous data section */}
                      <Typography
                        variant="h6"
                        sx={{
                          // Uses the theme's primary color
                          color: '#f57c00',
                          borderRadius: '2px',
                        }}
                      >
                        {getDropdownOptionValues(
                          currentSelectedLanguage,
                          value,
                          memberInfoData,
                          memberInfoData?.[key],
                          FIELD_TYPES.DROPDOWN,
                        )}
                      </Typography>
                    </UTableCell>
                    <UTableCell align="center">
                      {/* Updated data section  */}
                      <Typography
                        variant="h6"
                        sx={{
                          // Uses the theme's primary color
                          color: '#388e3c',
                          borderRadius: '2px',
                        }}
                      >
                        {/* {value}
                                  <br /> */}
                        {getDropdownOptionValues(
                          currentSelectedLanguage,
                          value,
                          memberInfoApplyData,
                          memberInfoApplyData?.[key],
                          FIELD_TYPES.DROPDOWN,
                        )}
                      </Typography>
                    </UTableCell>
                  </TableRow>
                ),
              )}
          </UDataTable>

          {updatedInfoDataKeyName === 'member_info' ? (
            <UCreateFieldSectionTextArea ref={commentRef}>
              <label htmlFor="">Comment</label>
              <TextareaAutosize {...register('comment')} />
            </UCreateFieldSectionTextArea>
          ) : null}
        </Box>
      </Box>
    </Modal>
  );
};

const PopupHeaderBox = styled(Box)`
  position: sticky;
  width: 100%;
  background: #da291c;
  z-index: 99;
  top: 0;
  left: 0;

  button {
    color: #fff;
  }
`;

const popupModalStyle = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: '80%',
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  height: '90%',
  overflow: 'auto',
  p: 0,
};

// Previous popup modal data, remove when everything works fine

// <Modal
//   open={openCompareModal}
//   onClose={handleCompareClose}
//   aria-labelledby="modal-modal-title"
//   aria-describedby="modal-modal-description"
// >
//   <Box sx={style}>
//     <PopupHeaderBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
//       <Box>
//         <Button
//           onClick={() =>
//             handleApprovalDisapproval(
//               true,
//               popupModalData?.id,
//               updatedInfoDataKeyName as string as FIELDNAMETYPE,
//             )
//           }
//           autoFocus
//         >
//           Approve
//         </Button>
//         <Button onClick={handleScrollToComment}>Comment</Button>
//       </Box>
//       <ClearIcon sx={{ color: '#FFF', cursor: 'pointer' }} onClick={handleCompareClose} />
//     </PopupHeaderBox>
//     <Box sx={{ padding: '20px' }}>
//       <UCreateFieldSection>
//         <label htmlFor="">Language</label>
//         <UCreateSelectFormControl fullWidth>
//           <Select
//             labelId="demo-simple-select-label"
//             id="demo-simple-select"
//             value={currentSelectedLanguage}
//             label="language"
//             onChange={(event) => changeCurrentSelectedLanguage(event.target.value)}
//           >
//             <MenuItem key={'en'} value={'en'}>
//               English
//             </MenuItem>
//             <MenuItem key={'ta'} value={'ta'}>
//               Tamil
//             </MenuItem>
//             <MenuItem key={'si'} value={'si'}>
//               Sinhala
//             </MenuItem>
//           </Select>
//         </UCreateSelectFormControl>
//       </UCreateFieldSection>

//       <UDataTable title="HH Update Member List" headerCells={compareTableheadCells} tableData={[]}>
//         {Object.entries(updatedInfoKeyList).length > 0 &&
//           Object.entries(updatedInfoKeyList).map(([key, value]: any, index: number) =>
//             key === 'beneficiary_uuid' || key === 'name' ? null : (
//               <TableRow key={`${key}_${value}_${index}`}>
//                 <UTableCell align="center">{index + 1}</UTableCell>
//                 <UTableCell align="center">
//                   {/* {value}
//                   <br /> */}
//                   {getDropdownOptionValues(currentSelectedLanguage, value, [], null, FIELD_TYPES.TITLE)}
//                 </UTableCell>
//                 <UTableCell align="center">
//                   {/* Previous data section */}
//                   <Typography
//                     variant="h6"
//                     sx={{
//                       // Uses the theme's primary color
//                       color: '#f57c00',
//                       borderRadius: '2px',
//                     }}
//                   >
//                     {/* {value}
//                     <br /> */}
//                     {getDropdownOptionValues(
//                       currentSelectedLanguage,
//                       value,
//                       memberInfoData,
//                       memberInfoData?.[key],
//                       FIELD_TYPES.DROPDOWN,
//                     )}
//                   </Typography>
//                 </UTableCell>
//                 <UTableCell align="center">
//                   {/* Updated data section  */}
//                   <Typography
//                     variant="h6"
//                     sx={{
//                       // Uses the theme's primary color
//                       color: '#388e3c',
//                       borderRadius: '2px',
//                     }}
//                   >
//                     {/* {value}
//                     <br /> */}
//                     {getDropdownOptionValues(
//                       currentSelectedLanguage,
//                       value,
//                       memberInfoApplyData,
//                       memberInfoApplyData?.[key],
//                       FIELD_TYPES.DROPDOWN,
//                     )}
//                   </Typography>
//                 </UTableCell>
//               </TableRow>
//             ),
//           )}
//       </UDataTable>

//       {updatedInfoDataKeyName === 'member_info' ? (
//         <UCreateFieldSectionTextArea ref={commentRef}>
//           <label htmlFor="">Comment</label>
//           <TextareaAutosize {...register('comment')} />
//         </UCreateFieldSectionTextArea>
//       ) : null}
//     </Box>
//   </Box>
// </Modal>
