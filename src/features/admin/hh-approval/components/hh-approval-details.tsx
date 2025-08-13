//prettier-ignore
import { Alert, Backdrop, Box, Button, Card, Container, Fade, Grid, MenuItem, Modal, Paper, Select, Snackbar, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextareaAutosize, Typography, styled, } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import React, { useEffect, useRef, useState } from 'react';
import { findMismatchesColumn, getDifferingKeysMap } from 'src/utils/find-data-mismatches';
import { useNavigate, useParams } from 'react-router-dom';

import { UserApplyService } from '../user-apply-service';

import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';

import {
  UCreateContainerHeaderContent,
  UCreateContainerHeaderContentParent,
  UCreateFieldSection,
  UCreateSelectFormControl,
} from 'src/components/u-commons';

import { BackButton } from 'src/components/back-button';
import { useSelector } from 'react-redux';
import { RootState } from 'src/redux';
import { useForm } from 'react-hook-form';
import UDataTable from 'src/components/u-data-table';
import { UTableCell, TableActionSection, UTableDefaultActionBtn } from 'src/components/u-data-table/component/styled';
import { HeadCell } from 'src/shared/models/u-data-table.model';

enum FIELD_TYPES {
  DROPDOWN = 'dropdown',
  TITLE = 'label',
  QUESTION = 'question',
}

enum FIELD_NAMES {
  GENERAL = 'general_info',
  INCOME = 'income',
  ASSET = 'asset',
  MEDICAL = 'medical',
  EDUCATION = 'education',
  DEFAULT = '',
  ALL = 'ALL',
}

type FIELDTYPE = FIELD_TYPES.DROPDOWN | FIELD_TYPES.TITLE | FIELD_TYPES.QUESTION;
type FIELDNAMETYPE =
  | FIELD_NAMES.GENERAL
  | FIELD_NAMES.INCOME
  | FIELD_NAMES.ASSET
  | FIELD_NAMES.MEDICAL
  | FIELD_NAMES.EDUCATION
  | FIELD_NAMES.DEFAULT
  | FIELD_NAMES.ALL;

const headCells: HeadCell[] = [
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
    label: 'Member Name',
  },
  {
    id: 'member_nic',
    numeric: true,
    disablePadding: false,
    label: 'Member NIC',
  },
  // {
  //   id: 'data_category',
  //   numeric: true,
  //   disablePadding: false,
  //   label: 'Data Category',
  // },
  // {
  //   id: 'updated_prompt',
  //   numeric: true,
  //   disablePadding: false,
  //   label: 'Updated Prompt',
  // },
  // {
  //   id: 'previous_info',
  //   numeric: true,
  //   disablePadding: false,
  //   label: 'Previous Info',
  // },
  {
    id: 'updated_info',
    numeric: true,
    disablePadding: false,
    label: 'Updated Infos',
  },
  // {
  //   id: 'supporting_file',
  //   numeric: true,
  //   disablePadding: false,
  //   label: 'Supporting File',
  // },
  {
    id: 'action',
    numeric: true,
    disablePadding: false,
    label: 'Action',
  },
];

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

const ImgModal = styled(Modal)({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '&:hover': {
    backgroundColor: 'rgba(0,0,0,0.3)', // Fixed capitalization for "backgroundColor"
  },
});

interface IFormInput {
  comment: string;
}

export const HHApprovalDetails = () => {
  const navigate = useNavigate();
  const i18nLocale = useSelector((state: RootState) => state.languages.i18nLocale);
  const [open, setOpen] = React.useState(false);

  const {
    register,
    formState: { errors: _ },
    getValues,
    reset,
  } = useForm<IFormInput>();

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setCurrentFieldName(FIELD_NAMES.DEFAULT);
    setGeneralInfoMismatches({});
    setAssetMismatches({});
    setEducationMismatches({});
    setMedicalMismatches({});
    setIncomeMismatches({});
  };

  const userApplyService = new UserApplyService();
  const { hh_number, merchant_user } = useParams();

  const [hhInfo, setHHInfo] = useState<any>();
  const [selectedHHInfo, setSelectedHHInfo] = useState<any>();

  const callUserApply = async () => {
    const res = await userApplyService.findByHHMerchant(hh_number as string, Number(merchant_user));
    if ((res?.data as any)?.data.length === 0 && confirm('Sorry, no data found. Return back to list page')) {
      returnToApprovalList();
    }

    setHHInfo((res?.data as any)?.data);
  };

  const isEmpty = (value: any) => {
    if (value === null || value === undefined || value === '') return true;
    if (Array.isArray(value) && value.length === 0) return true;
    if (typeof value === 'object' && value !== null && Object.keys(value).length === 0) return true;
    return false;
  };

  const checkForMismatches = (excludedKey: string) => {
    const mismatches = {
      assetMismatches,
      generalInfoMismatches,
      incomeMismatches,
      medicalMismatches,
      educationMismatches, // ✅ Only check first element
    };

    return Object.entries(mismatches)
      .filter(([key]) => key !== excludedKey) // ✅ Remove excluded key from checking
      .every(([, value]) => isEmpty(value));
  };

  useEffect(() => {
    if (merchant_user && hh_number) {
      callUserApply();
    }
  }, [hh_number, merchant_user]);

  const [approval, setApproval] = useState<any>(0);

  const approveChanges = async (approve = true) => {
    const data: any = {};
    const comment = getValues('comment');

    if (
      generalInfoMismatches &&
      (currentFieldName === FIELD_NAMES.DEFAULT || currentFieldName === FIELD_NAMES.GENERAL)
    ) {
      data.general_info_applay = generalInfoMismatches;
      data.general_info_applay.data_approval_status = approve;
      data.general_info_applay.live_data_id = selectedHHInfo?.general_info_applay?.live_data_id;

      if (comment !== '') data.general_info_applay.comment = comment;

      if (checkForMismatches('generalInfoMismatches')) {
        data.apply_status = false;
      } else {
        data.apply_status = true;
      }
    }

    if (incomeMismatches && (currentFieldName === FIELD_NAMES.DEFAULT || currentFieldName === FIELD_NAMES.INCOME)) {
      data.income_applay = incomeMismatches;
      data.income_applay.data_approval_status = approve;
      data.income_applay.live_data_id = selectedHHInfo?.income_applay?.live_data_id;

      if (comment !== '') data.income_applay.comment = comment;

      if (checkForMismatches('incomeMismatches')) {
        data.apply_status = false;
      } else {
        data.apply_status = true;
      }
    }

    if (assetMismatches && (currentFieldName === FIELD_NAMES.DEFAULT || currentFieldName === FIELD_NAMES.ASSET)) {
      data.asset_applay = assetMismatches;
      data.asset_applay.data_approval_status = approve;
      data.asset_applay.live_data_id = selectedHHInfo?.asset_applay?.live_data_id;

      if (comment !== '') data.asset_applay.comment = comment;

      if (checkForMismatches('assetMismatches')) {
        data.apply_status = false;
      } else {
        data.apply_status = true;
      }
    }

    if (medicalMismatches && (currentFieldName === FIELD_NAMES.DEFAULT || currentFieldName === FIELD_NAMES.MEDICAL)) {
      data.medical_applay = medicalMismatches;
      data.medical_applay.data_approval_status = approve;
      data.medical_applay.live_data_id = selectedHHInfo?.medical_applay?.live_data_id;

      if (comment !== '') data.medical_applay.comment = comment;

      if (checkForMismatches('medicalMismatches')) {
        data.apply_status = false;
      } else {
        data.apply_status = true;
      }
    }

    if (
      educationMismatches &&
      (currentFieldName === FIELD_NAMES.DEFAULT || currentFieldName === FIELD_NAMES.EDUCATION)
    ) {
      const educationApply = educationMismatches;
      educationApply.data_approval_status = approve;
      educationApply.live_data_id = selectedHHInfo?.education_applay[0]?.live_data_id;

      data.education_applay = [{ ...educationApply }];

      if (comment !== '') data.education_applay.comment = comment;

      if (checkForMismatches('educationMismatches')) {
        data.apply_status = false;
      } else {
        data.apply_status = true;
      }
    }

    if (currentFieldName === FIELD_NAMES.DEFAULT) data.apply_status = false;

    const res = await userApplyService.create(data);
    if (res.status === 200 || res.status === 201) {
      handleClose();
      setOpenSnackbar(true);
      reset({ comment: '' });
      handleCompareClose();
      setTimeout(() => {
        callUserApply();
        // returnToApprovalList();
      }, 1000);
    }
  };

  const returnToApprovalList = () => {
    navigate(`/admin/hh-approval/${merchant_user}`);
  };

  const [hhInfoId, setHHInfoId] = useState<any>(null);
  const [currentFieldName, setCurrentFieldName] = useState<any>(null);

  const handleApprovalDisapproval = (approve = true, id: number, fieldName = FIELD_NAMES.DEFAULT) => {
    if (approve) setApproval(1);
    else setApproval(2);
    handleClickOpen();
    setHHInfoId(id);
    if (id === hhInfoId) handleMismatchDataChange();
    setCurrentFieldName(fieldName);
  };

  const [generalInfoMismatches, setGeneralInfoMismatches] = useState<any>();
  const [medicalMismatches, setMedicalMismatches] = useState<any>();
  const [incomeMismatches, setIncomeMismatches] = useState<any>();
  const [assetMismatches, setAssetMismatches] = useState<any>();
  const [educationMismatches, setEducationMismatches] = useState<any>();
  const handleMismatchDataChange = () => {
    const prevHH = hhInfo;
    const filteredHH = prevHH.filter((data: any) => data.id === hhInfoId);
    const hhInfoObj = filteredHH[0];
    setSelectedHHInfo(hhInfoObj);

    if (hhInfoObj?.general_info_applay) {
      const general_info_mismatches = findMismatchesColumn(hhInfoObj?.general_info, hhInfoObj?.general_info_applay);
      setGeneralInfoMismatches(general_info_mismatches);
    }

    if (hhInfoObj?.medical_applay) {
      const medical_info_mismatches = findMismatchesColumn(hhInfoObj?.medical, hhInfoObj?.medical_applay);
      setMedicalMismatches(medical_info_mismatches);
    }

    if (hhInfoObj?.income_applay) {
      const income_info_mismatches = findMismatchesColumn(hhInfoObj?.income, hhInfoObj?.income_applay);
      setIncomeMismatches(income_info_mismatches);
    }

    if (hhInfoObj?.asset_applay) {
      const asset_info_mismatches = findMismatchesColumn(hhInfoObj?.asset, hhInfoObj?.asset_applay);
      setAssetMismatches(asset_info_mismatches);
    }

    if (hhInfoObj?.education_applay && hhInfoObj?.education_applay?.length > 0) {
      const education_info_mismatches = findMismatchesColumn(hhInfoObj?.education[0], hhInfoObj?.education_applay[0]);
      setEducationMismatches(education_info_mismatches);
    }
  };

  useEffect(() => {
    if (hhInfoId && hhInfoId !== null) {
      handleMismatchDataChange();
    }
  }, [hhInfoId]);

  const [openSnackbar, setOpenSnackbar] = useState<boolean>(false);
  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };

  const [openCompareModal, setOpenCompare] = React.useState(false);
  const [popupModalData, setPopupModalData] = useState<any>();
  const handleCompareOpen = (key: string, data: any) => {
    setOpenCompare(true);
    let keys;
    if (key === 'education') {
      keys = getDifferingKeysMap(data?.[`${key}`][0], data?.[`${key}_applay`][0]);
    } else {
      keys = getDifferingKeysMap(data?.[`${key}`], data?.[`${key}_applay`]);
    }
    // const medicalKeys = getDifferingKeysMap(data?.medical, data?.medical_applay);
    setUpdatedInfoKeyList(keys ?? []);
    setUpdatedInforDataKeyName(key);
    setPopupModalData(data);
    fetchAllImages(data?.[key], data?.[`${key}_applay`]);
  };

  const handleCompareClose = () => {
    setOpenCompare(false);
    setUpdatedInfoKeyList([]);
    setUpdatedInforDataKeyName('');
  };

  const [imageUrls, setImageUrls] = useState<any>({}); // Object to store image URLs by key

  const [updatedInfoKeyList, setUpdatedInfoKeyList] = useState({});
  const [updatedInfoDataKeyName, setUpdatedInforDataKeyName] = useState('');

  const fetchAllImages = async (data: any, data_apply: any) => {
    const imageMap: any = {};
    const validExtensions = /\.(jpg|jpeg|png|gif|bmp|webp)$/i;

    // Recursive function to find all image URLs in the object
    const findImageUrls = (obj: any) => {
      for (const key in obj) {
        if (typeof obj[key] === 'object' && obj[key] !== null) {
          findImageUrls(obj[key]); // Recurse for nested objects
        } else if (
          (key.endsWith('_img_url') || key.endsWith('_img') || key == 'image_floor' || key == 'photo_of_house_right') &&
          obj[key] && // Value is a string
          validExtensions.test(obj[key]) &&
          !obj[key].startsWith('http')
        ) {
          const identifier = obj[key].split('.')[0]; // Extract the identifier before the file extension
          imageMap[identifier] = obj[key];
        }
      }
    };

    findImageUrls(data); // Find all image URLs in the response
    findImageUrls(data_apply); // Find all image URLs in the response

    // Fetch all images
    const fetchedImages = await Promise.all(
      Object.entries(imageMap).map(async ([id, filename]) => {
        try {
          const response = await userApplyService.image(filename as string);
          const blobUrl = URL.createObjectURL(response.data as any); // Create blob URL
          return { id, url: blobUrl }; // Return the id and the blob URL
        } catch (error) {
          console.error(`Failed to fetch image ${filename}:`, error);
          return { id, url: null }; // Return null if fetching fails
        }
      }),
    );

    // Store valid blob URLs in state
    const imageObject = fetchedImages.reduce((acc: any, { id, url }: any) => {
      if (url) {
        acc[id] = url; // Add valid blob URLs
      }
      return acc;
    }, {});

    // Update state
    setImageUrls(imageObject);
  };

  const [openImgPopup, setOpenImgPopup] = useState(false);
  const [image, setImage] = useState('false');
  const commentRef = useRef<HTMLDivElement>(null);
  const handleScrollToComment = () => {
    commentRef?.current && commentRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleImgPopupClose = () => {
    setOpenImgPopup(false);
  };

  const handleImagePopupOpen = (value: string) => {
    setImage(value);
    setOpenImgPopup(true);
  };

  const updatedInfoSections = (data: any) => {
    if (!data) return;

    const medical = data.medical_applay !== null ? getDifferingKeysMap(data.medical, data.medical_applay) : null;
    const asset = data.asset_applay !== null ? getDifferingKeysMap(data.asset, data.asset_applay) : null;
    const education =
      data.education_applay.length > 0 ? getDifferingKeysMap(data.education[0], data.education_applay[0]) : null;
    const income = data.income_applay !== null ? getDifferingKeysMap(data.income, data.income_applay) : null;
    const general =
      data.general_info_applay !== null ? getDifferingKeysMap(data.general_info, data.general_info_applay) : null;

    return (
      <Grid container>
        {medical !== null && Object.keys(medical).length !== 0 ? (
          <Grid item md={12}>
            <Button onClick={() => handleCompareOpen('medical', data)}>Compare Medical Data</Button>
          </Grid>
        ) : null}

        {asset !== null && Object.keys(asset).length !== 0 ? (
          <Grid item md={12}>
            <Button onClick={() => handleCompareOpen('asset', data)}>Compare Asset Data</Button>
          </Grid>
        ) : null}

        {general !== null && Object.keys(general).length !== 0 ? (
          <Grid item md={12}>
            <Button onClick={() => handleCompareOpen('general_info', data)}>Compare General Info Data</Button>
          </Grid>
        ) : null}

        {income !== null && Object.keys(income).length !== 0 ? (
          <Grid item md={12}>
            <Button onClick={() => handleCompareOpen('income', data)}>Compare Income Data</Button>
          </Grid>
        ) : null}

        {education !== null && Object.keys(education).length !== 0 ? (
          <Grid item md={12}>
            <Button onClick={() => handleCompareOpen('education', data)}>Compare Education Data</Button>
          </Grid>
        ) : null}

        {Object.entries(updatedInfoKeyList).length > 0 ? (
          <Modal
            open={openCompareModal}
            onClose={handleCompareClose}
            aria-labelledby="modal-modal-title"
            aria-describedby="modal-modal-description"
          >
            <Box sx={style}>
              <PopupHeaderBox sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                  <Button
                    onClick={() =>
                      handleApprovalDisapproval(
                        true,
                        popupModalData?.id,
                        updatedInfoDataKeyName as string as FIELDNAMETYPE,
                      )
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

                <UDataTable title="HH Update List" headerCells={compareTableheadCells} tableData={[]}>
                  {Object.entries(updatedInfoKeyList).length > 0 &&
                    Object.entries(updatedInfoKeyList).map(([key, value]: any, index: number) => (
                      <TableRow key={key}>
                        <UTableCell align="center">{index + 1}</UTableCell>
                        <UTableCell align="center">
                          {/* {value} <br /> */}
                          {getDropdownOptionValues(currentSelectedLanguage, value, null, FIELD_TYPES.TITLE)}
                        </UTableCell>
                        <UTableCell align="center">
                          <Typography
                            variant="h6"
                            sx={{
                              // Uses the theme's primary color
                              color: '#f57c00',
                              borderRadius: '2px',
                            }}
                          >
                            {updatedInfoDataKeyName === 'education'
                              ? getDropdownOptionValues(
                                  currentSelectedLanguage,
                                  value,
                                  popupModalData?.[`${updatedInfoDataKeyName}`][0]?.[key],
                                )
                              : getDropdownOptionValues(
                                  currentSelectedLanguage,
                                  value,
                                  popupModalData?.[`${updatedInfoDataKeyName}`]?.[key],
                                )}
                          </Typography>
                        </UTableCell>
                        <UTableCell align="center">
                          <Typography
                            variant="h6"
                            sx={{
                              // Uses the theme's primary color
                              color: '#388e3c',
                              borderRadius: '2px',
                            }}
                          >
                            {popupModalData?.[`${updatedInfoDataKeyName}_applay`]?.[key] !== 0 &&
                            popupModalData?.[`${updatedInfoDataKeyName}_applay`]?.[key] !== null &&
                            popupModalData?.[`${updatedInfoDataKeyName}_applay`]?.[key] !== 'null'
                              ? updatedInfoDataKeyName === 'education'
                                ? getDropdownOptionValues(
                                    currentSelectedLanguage,
                                    value,
                                    popupModalData?.[`${updatedInfoDataKeyName}_applay`][0]?.[key],
                                    FIELD_TYPES.DROPDOWN,
                                    'applay',
                                  )
                                : getDropdownOptionValues(
                                    currentSelectedLanguage,
                                    value,
                                    popupModalData?.[`${updatedInfoDataKeyName}_applay`]?.[key],
                                    FIELD_TYPES.DROPDOWN,
                                    'applay',
                                  )
                              : 'N/A'}
                          </Typography>
                        </UTableCell>
                      </TableRow>
                    ))}
                </UDataTable>

                <UCreateFieldSectionTextArea ref={commentRef}>
                  <label htmlFor="">Comment</label>
                  <TextareaAutosize
                    {...register('comment')}
                    // onChange={(event) => handleCommentChange(event.target.value)}
                  />
                </UCreateFieldSectionTextArea>
              </Box>
            </Box>
          </Modal>
        ) : null}

        <ImgModal
          open={openImgPopup}
          onClose={handleImgPopupClose}
          closeAfterTransition
          BackdropComponent={Backdrop}
          BackdropProps={{
            timeout: 500,
          }}
        >
          <>
            <ModalCloseBtn onClick={handleImgPopupClose}>
              <ClearIcon />
            </ModalCloseBtn>
            <Fade in={openImgPopup} timeout={500}>
              <img src={image} alt="asd" style={{ maxHeight: '90%', maxWidth: '90%', zIndex: '999' }} />
            </Fade>
          </>
        </ImgModal>
      </Grid>
    );
  };

  const [dropdownValues, setDropdownValues] = useState<any>();
  useEffect(() => {
    setDropdownValues(i18nLocale);
  }, [i18nLocale]);

  const conditionalKeys: any = {
    have_owns_vehicles: 'number_of_vehicles,vehicles_type',
    have_economic_machinery: 'quantity_of_machinery_type,machinery_type',
    have_animal_husbandry_livestock: 'animal_husbandry_type_number,animal_husbandry_livestock_type',
  };

  const redirectedFieldName: any = {
    member_img_url: 'member_photo',
    medical_records_img: 'medical_records',
  };

  const getDropdownOptionValues = (
    langKey: string,
    key: string,
    values = null,
    type: FIELDTYPE = FIELD_TYPES.DROPDOWN,
    dataInfoKeySuffix = '',
  ) => {
    // if is inside conditionalKeys
    if (conditionalKeys[key] && type === FIELD_TYPES.DROPDOWN) {
      if (values !== 1) return 'N/A';
      // has some nested values
      const childObj = conditionalKeys[key];
      const childObjValues = childObj.split(',');
      const options = dropdownValues[langKey][`${childObjValues[1]}_${type}`]?.options;

      // exm: asset / asset_applay
      const dataKeyName =
        dataInfoKeySuffix === '' ? updatedInfoDataKeyName : `${updatedInfoDataKeyName}_${dataInfoKeySuffix}`;
      let optionsData = popupModalData[dataKeyName][childObjValues[0]];

      optionsData = JSON.parse(optionsData);

      if (optionsData?.length === 0) return 'N/A';
      const dataValues = [];

      for (const value of optionsData) {
        for (const [key, item] of Object.entries(value)) {
          const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(key));
          if (data)
            dataValues.push({
              value: data[0]?.title,
              quantity: item,
            });
        }
      }

      if (dataValues?.length === 0) return 'No Data';

      return (
        <TableContainer component={Paper} sx={{ minWidth: 'fit-content' }}>
          <Table sx={{ minWidth: 'fit-content' }} size="small" aria-label="a dense table">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell align="right">Quantity</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataValues.map((row: any) => (
                <TableRow key={row.value} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell component="th" scope="row">
                    {row.value}
                  </TableCell>
                  <TableCell align="right">{row?.quantity}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      );
    }

    if (type === FIELD_TYPES.TITLE) {
      if (redirectedFieldName[key]) {
        // if the field name has no title regarding, we must show its related
        return dropdownValues[langKey][`${redirectedFieldName[key]}_${type}`]?.options[0]?.title;
      }

      if (
        dropdownValues[langKey][`${key}_${type}`]?.options[0]?.title === '' ||
        !dropdownValues[langKey][`${key}_${type}`]?.options
      )
        return key;
      else return dropdownValues[langKey][`${key}_${type}`]?.options[0]?.title;
    }

    const validExtensions = /\.(jpg|jpeg|png|gif|bmp|webp)$/i;

    // N/A = "Title Values for field"
    if (values && /\bimage\b|\.png|\.jpg|\.jpeg|\.gif/i.test(values) && validExtensions.test(values)) {
      const identifier = (values as string).split('.')[0]; // Extract the identifier before the file extension
      if (imageUrls[identifier]) {
        return (
          <img
            style={{ cursor: 'pointer' }}
            src={imageUrls[identifier]}
            onClick={() => handleImagePopupOpen(imageUrls[identifier])}
            alt=""
            width={'100px'}
            height={'100px'}
          />
        );
      }
      return 'N/A | Image Format Not Supported.';
    }

    if (dropdownValues[langKey][`${key}_${type}`]?.options) {
      const dropdownValueList: any[] = [];
      const options = dropdownValues[langKey][`${key}_${type}`]?.options;

      if (typeof values === 'string' && (values as string).includes(',')) {
        const requestedValues = (values as string).split(',');
        for (const value of requestedValues) {
          const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(value));
          if (data) dropdownValueList.push(data[0]?.title);
        }
      } else {
        if (dropdownValues[langKey][`${key}_${type}`]?.options?.length === 0 && typeof values === 'number')
          return values;

        const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(values));

        if (data.length > 0) dropdownValueList.push(data[0]?.title);
      }

      return dropdownValueList.length > 0
        ? dropdownValueList.map((value, index) => (
            <p key={index} title={value}>
              {value}
            </p>
          ))
        : values;
    }

    if (values == null || values == '') return 'N/A';

    if (type === FIELD_TYPES.DROPDOWN && values !== null)
      return (values as string).length > 50 &&
        /\bimage\b|\.png|\.jpg|\.jpeg|\.gif/i.test(values) &&
        (values as string).startsWith('http') ? (
        <p title={values}>{(values as string).slice(0, 50)}...</p>
      ) : (
        values
      );

    return 'N/A';
  };

  const [currentSelectedLanguage, setCurrentSelectedLanguage] = useState<any>('en');
  const changeCurrentSelectedLanguage = (lang: string) => {
    setCurrentSelectedLanguage(lang);
  };

  return (
    <Container maxWidth="xl">
      <Snackbar
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={handleSnackbarClose}
      >
        <Alert onClose={handleSnackbarClose} severity="success" variant="filled" sx={{ width: '100%' }}>
          Information Updated Succesfully
        </Alert>
      </Snackbar>

      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">Approve or Reject updated information</DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <Alert severity={approval === 1 ? 'success' : 'warning'}>
              {approval === 1
                ? 'Are you sure to approve the updated information?'
                : 'Are you sure to disapprove the updated information?'}
            </Alert>
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Exit</Button>
          <Button onClick={() => approveChanges(approval)} autoFocus>
            Continue
          </Button>
        </DialogActions>
      </Dialog>

      <Grid container>
        <Grid item md={12}>
          <UCreateContainerHeaderContentParent sx={{ marginTop: '20px', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', columnGap: '5px', alignItems: 'center' }}>
              <UCreateContainerHeaderContent>
                <BackButton URL={`/admin/hh-approval/${merchant_user}`} />
              </UCreateContainerHeaderContent>

              <UCreateContainerHeaderContent>
                <Typography variant="h2">HH Data Approval</Typography>
                <Typography variant="h4">Home - Approval - HH List - HH</Typography>
              </UCreateContainerHeaderContent>
            </div>
            <div className="language-dropdown">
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
            </div>
          </UCreateContainerHeaderContentParent>

          <DetailsInfoCard>
            <div className="title">
              <h2>HH Info</h2>
            </div>
            <div className="contents">
              <div className="content">
                <h2>HH ID</h2>
                <p>{hhInfo?.length > 0 && hhInfo[0]?.general_info?.hh_number}</p>
              </div>

              <div className="content">
                <h2>HH Address</h2>
                <p>{hhInfo?.length > 0 && hhInfo[0]?.general_info?.address}</p>
              </div>

              <div className="content">
                <h2>HH Head</h2>
                <p>{hhInfo?.length > 0 && hhInfo[0]?.general_info?.hh_head_name}</p>
              </div>
            </div>
          </DetailsInfoCard>

          <TotalListSection>
            <Grid container>
              <Grid item md={12}>
                <UDataTable title="HH Update List" headerCells={headCells} tableData={[]}>
                  {hhInfo?.length > 0 &&
                    hhInfo?.map((info: any, index: number) => {
                      return (
                        <TableRow key={info?.id}>
                          <UTableCell align="center">{index + 1}</UTableCell>
                          <UTableCell align="center">{info?.general_info?.beneficiary_name}</UTableCell>
                          <UTableCell align="center">{info?.general_info?.beneficiary_nic_number}</UTableCell>
                          {/* <UTableCell align="center">
                            <DataCategoryWrapper>
                              <span>Health</span>
                            </DataCategoryWrapper>
                          </UTableCell> */}
                          {/* <UTableCell align="center">
                            Do you have difficulty hearing, even if using a hearing aid?
                          </UTableCell>
                          <UTableCell align="center">No problem at all</UTableCell> */}
                          {/* <UTableCell align="center">
                            <UpdatedInfoWrapper>
                              <span>A lot of difficulties</span>
                            </UpdatedInfoWrapper>
                          </UTableCell> */}
                          <UTableCell align="center">{updatedInfoSections(info)}</UTableCell>
                          <UTableCell align="center">
                            <TableActionSection>
                              <ApproveBtn onClick={() => handleApprovalDisapproval(true, info?.id)}>Approve</ApproveBtn>
                              <RejectBtn onClick={() => handleApprovalDisapproval(false, info?.id)}>Reject</RejectBtn>
                            </TableActionSection>
                          </UTableCell>
                        </TableRow>
                      );
                    })}
                </UDataTable>
              </Grid>
            </Grid>
          </TotalListSection>
        </Grid>
      </Grid>
    </Container>
  );
};

const RejectBtn = styled(UTableDefaultActionBtn)`
  background: #ffb7b7;
`;

const ApproveBtn = styled(UTableDefaultActionBtn)`
  background: #b7ffc6;
`;

const DetailsInfoCard = styled(Card)`
  margin-top: 35px;
  padding: 30px 35px;

  .title {
    h2 {
      position: relative;
      color: #172b4d;
      font-size: 14px;
      text-align: left;
      margin: 0;
      padding-left: 10px;

      &::before {
        content: '';
        width: 4px;
        height: 30px;
        background: #186ade;
        position: absolute;
        left: 0;
        top: -12px;
      }
    }
  }

  .contents {
    margin-top: 30px;

    .content {
      display: flex;
      column-gap: 20px;

      h2,
      p {
        font-weight: 600;
        line-height: 20px;
        text-align: left;
        font-size: 14px;
      }

      h2 {
        color: #186ade;
        min-width: 90px;
      }

      p {
        color: #172b4d;
      }
    }
  }
`;

const TotalListSection = styled(Grid)`
  margin-top: 22px;
`;

const style = {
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

const ModalCloseBtn = styled('button')`
  border: none;
  position: absolute;
  top: 0;
  right: 0;
  background: #da291c;
  width: 50px;
  height: 30px;
  border-radius: 2px;

  .MuiSvgIcon-root {
    color: #fff;
  }
`;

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

const UCreateFieldSectionTextArea = styled(UCreateFieldSection)`
  display: flex;
  flex-direction: column;
  height: 150px;

  textarea {
    border: 1px solid #efefef;
    height: 150px !important;
    padding: 10px;
    outline: none;

    &:focus {
      border: 1px solid #efefef;
    }
  }
`;
