// prettier-ignore
import { Alert, Backdrop, Button, Card, Container, Fade, Grid, MenuItem, Modal, Select, Snackbar, TableRow, Typography, styled, } from '@mui/material';
import ClearIcon from '@mui/icons-material/Clear';
import React, { useEffect, useState } from 'react';
import { findMismatchesColumn, getDifferingKeysMap, getDifferingKeysMapMultiple } from 'src/utils/find-data-mismatches';
import { useNavigate, useParams } from 'react-router-dom';
import { UserApplyService } from '../user-apply-service';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
// prettier-ignore
import { UCreateContainerHeaderContent, UCreateContainerHeaderContentParent, UCreateFieldSection, UCreateSelectFormControl, } from 'src/components/u-commons';
import { BackButton } from 'src/components/back-button';
// import { useSelector } from 'react-redux';
// import { RootState } from 'src/redux';
import { useForm } from 'react-hook-form';
import { languages } from '../../reports/lang';
import { UTableCell, TableActionSection, UTableDefaultActionBtn } from 'src/components/u-data-table/component/styled';
import UDataTable from 'src/components/u-data-table';
import { HeadCell } from 'src/shared/models/u-data-table.model';
import { fetchAllImages } from '../utils/fetch-related-images';
import { HHInfoModal } from './hh-info-modal';
import { getApprovalChangesUpdatedData } from '../utils/approval-changes-logic';
import { FIELD_NAMES, FIELD_TYPES, FIELDTYPE, IFormInput } from '../utils/hh-info-types';
import { getDropdownOptionValueList } from '../utils/get-dropdown-option-value-list';

const headCells: HeadCell[] = [
  {
    id: 'sn',
    numeric: true,
    disablePadding: true,
    label: 'SN',
  },
  {
    id: 'hh_serial_no',
    numeric: true,
    disablePadding: false,
    label: 'HH Serial No',
  },
  {
    id: 'member_nic',
    numeric: true,
    disablePadding: false,
    label: 'Member NIC',
  },
  {
    id: 'updated_info',
    numeric: true,
    disablePadding: false,
    label: 'Updated Infos',
  },
  {
    id: 'action',
    numeric: true,
    disablePadding: false,
    label: 'Action',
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

export const HHApprovalMemberDetails = () => {
  const navigate = useNavigate();
  // const i18nLocale = useSelector((state: RootState) => state.languages.i18nLocale);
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
    resetHandleCloseOperations();
  };

  const resetHandleCloseOperations = () => {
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

    const HH_INFO = [...hhInfo];
    const currentHHInfo = HH_INFO?.filter((item) => item?.id === hhInfoId);

    const updatedData = getApprovalChangesUpdatedData(data, {
      isMultipleDataApproval,
      currentHHInfo,
      approve,
      comment,
      memberInfoMismatches,
      memberInfoApplyData,
      checkForMismatches,
      currentFieldName,
    });

    const res = await userApplyService.create(updatedData);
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
    setIsMultipleDataApproval(false);
  };

  const returnToApprovalList = () => {
    navigate(`/admin/hh-approval/${merchant_user}`);
  };

  const [hhInfoId, setHHInfoId] = useState<any>(null);
  const [currentFieldName, setCurrentFieldName] = useState<any>(null);
  const [isMultipleDataApproval, setIsMultipleDataApproval] = useState<any>(false);

  const handleApprovalDisapproval = (
    approve = true,
    id: number,
    fieldName = FIELD_NAMES.DEFAULT,
    multipleApproval = false,
  ) => {
    setIsMultipleDataApproval(multipleApproval);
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
  const [memberInfoMismatches, setMemberInfoMismatches] = useState<any>();

  const handleMismatchDataChange = () => {
    const prevHH = hhInfo;
    const filteredHH = prevHH.filter((data: any) => data.id === hhInfoId);
    const hhInfoObj = filteredHH[0];

    if (hhInfoObj?.household_info_apply && hhInfoObj?.household_info_apply?.member_info_apply?.length > 0) {
      const member_info_apply = findMismatchesColumn(memberInfoData, memberInfoApplyData);
      setMemberInfoMismatches(member_info_apply);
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
  const [memberInfoData, setMemberInfoData] = useState<any>(null);
  const [memberInfoApplyData, setMemberInfoApplyData] = useState<any>(null);

  const handleCompareOpen = (key: string, data: any, id?: any) => {
    setMemberInfoApplyData(null);
    setMemberInfoApplyData(null);

    const memberInfoData = getMemberInfoData(key, data);
    const memberApplyInfoData = getMemberInfoApplyData(key, data);

    let memberInfoValue;
    let memberApplyInfoValue;

    if (key === 'member_info') {
      memberInfoValue = memberInfoData?.filter((item: any) => item?.beneficiary_uuid === id);
      memberApplyInfoValue = memberApplyInfoData?.filter((item: any) => item?.beneficiary_uuid === id);

      if (memberInfoValue?.length > 0) setMemberInfoData(memberInfoValue[0]);
      if (memberApplyInfoValue?.length > 0) setMemberInfoApplyData(memberApplyInfoValue[0]);
    } else {
      setMemberInfoData(data?.household_info);
      setMemberInfoApplyData(data?.household_info_apply);
    }

    setOpenCompare(true);

    const keys = getCompareDifferentKeys(key, data, memberInfoValue, memberApplyInfoValue);
    setUpdatedInfoKeysList(key, keys);
    setUpdatedInforDataKeyName(key);
    setPopupModalData(data);
    fetchHHInfoPopupModalImages(memberInfoValue, memberApplyInfoValue, data, key);
  };

  const getMemberInfoApplyData = (key: string, data: any) => {
    const value = key === 'household_info' ? data?.household_info_apply : data?.household_info_apply?.[`${key}_apply`];

    return value;
  };

  const getMemberInfoData = (key: string, data: any) => {
    const value = key === 'household_info' ? data?.household_info : data?.household_info?.[`${key}`];

    return value;
  };

  const setUpdatedInfoKeysList = (key: string, keys: any) => {
    if (key === 'member_info') {
      setUpdatedInfoKeyList(keys?.length > 0 ? keys[0] : []);
    } else {
      setUpdatedInfoKeyList(Object.entries(keys)?.length > 0 ? keys : []);
    }
  };

  const getCompareDifferentKeys = (key: string, data: any, memberInfoValue: any, memberApplyInfoValue: any) => {
    const keys =
      key === 'household_info'
        ? getDifferingKeysMap(data?.household_info, data?.household_info_apply)
        : getDifferingKeysMapMultiple(memberInfoValue, memberApplyInfoValue);

    return keys;
  };

  const fetchHHInfoPopupModalImages = (memberInfoValue: any, memberApplyInfoValue: any, data: any, key: any) => {
    if (key === 'member_info') {
      fetchAllImages(memberInfoValue[0], memberApplyInfoValue[0], userApplyService, setImageUrls);
    } else {
      fetchAllImages(data?.household_info, data?.household_info_apply, userApplyService, setImageUrls);
    }
  };

  const handleCompareClose = () => {
    setOpenCompare(false);
    setUpdatedInfoKeyList([]);
    setUpdatedInforDataKeyName('');
  };

  const [imageUrls, setImageUrls] = useState<any>({}); // Object to store image URLs by key

  const [updatedInfoKeyList, setUpdatedInfoKeyList] = useState({});
  const [updatedInfoDataKeyName, setUpdatedInforDataKeyName] = useState('');

  const [openImgPopup, setOpenImgPopup] = useState(false);
  const [image, setImage] = useState('false');

  const handleImgPopupClose = () => {
    setOpenImgPopup(false);
  };

  const handleImagePopupOpen = (value: string) => {
    setImage(value);
    setOpenImgPopup(true);
  };

  const memberShouldShow = (data: any, ben_uuid: any) => {
    const currentMember = data?.household_info_apply?.member_info_apply.filter(
      (item: any) => item?.beneficiary_uuid === ben_uuid,
    );

    if (currentMember && currentMember?.length > 0 && currentMember[0]?.data_approval_status === 0) return true;

    return false;
  };

  const updatedInfoSections = (data: any) => {
    if (!data) return;
    const household_info_data = { ...data };

    const member_infos =
      household_info_data?.household_info_apply !== null
        ? getDifferingKeysMapMultiple(
            household_info_data.household_info.member_info,
            household_info_data.household_info_apply.member_info_apply,
          )
        : null;

    const common_info_data =
      household_info_data?.household_info_apply !== null
        ? getDifferingKeysMap(household_info_data.household_info, household_info_data.household_info_apply)
        : null;

    return (
      <Grid container>
        <Grid item md={6}>
          {member_infos !== null && member_infos?.length > 0
            ? member_infos?.map((item: any, index: any) => {
                if (memberShouldShow(household_info_data, item?.beneficiary_uuid))
                  return (
                    <Grid item md={12} key={`${item?.beneficiary_uuid}_${index}`}>
                      <Button
                        onClick={() => handleCompareOpen('member_info', household_info_data, item?.beneficiary_uuid)}
                      >
                        {item?.name}
                      </Button>
                    </Grid>
                  );

                return null;
              })
            : null}
        </Grid>

        <Grid item md={6}>
          {common_info_data !== null && Object.entries(common_info_data)?.length > 0 ? (
            <Grid item md={12} key={`${household_info_data?.id}_${household_info_data?.nic_number}`}>
              <Button onClick={() => handleCompareOpen('household_info', household_info_data)}>Common Info</Button>
            </Grid>
          ) : null}
        </Grid>

        {Object.entries(updatedInfoKeyList).length > 0 ? (
          <HHInfoModal
            openCompareModal={openCompareModal}
            handleCompareClose={handleCompareClose}
            changeCurrentSelectedLanguage={changeCurrentSelectedLanguage}
            handleApproval={handleApprovalDisapproval}
            register={register}
            currentSelectedLanguage={currentSelectedLanguage}
            updatedInfoKeyList={updatedInfoKeyList}
            getDropdownOptionValues={getDropdownOptionValues}
            updatedInfoDataKeyName={updatedInfoDataKeyName}
            memberInfoData={memberInfoData}
            memberInfoApplyData={memberInfoApplyData}
            popupModalData={popupModalData}
          />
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

  // useEffect(() => {
  //   setDropdownValues(i18nLocale);
  // }, [i18nLocale]);

  useEffect(() => {
    setDropdownValues(languages);
  }, []);

  const getDropdownOptionValues = (
    langKey: string,
    key: string,
    data: any = [],
    values: any = null,
    type: FIELDTYPE = FIELD_TYPES.DROPDOWN,
    dataInfoKeySuffix = '',
  ) => {
    return getDropdownOptionValueList(
      langKey,
      key,
      data,
      values,
      type,
      dataInfoKeySuffix,
      dropdownValues,
      updatedInfoDataKeyName,
      popupModalData,
      imageUrls,
      handleImagePopupOpen,
    );
  };

  const [currentSelectedLanguage, setCurrentSelectedLanguage] = useState<any>('en');
  const changeCurrentSelectedLanguage = (lang: string) => {
    setCurrentSelectedLanguage(lang);
  };

  const shouldShowHouseHold = (data: any) => {
    let totalMemberPending = 0;

    data?.household_info_apply?.member_info_apply.map((item: any) => {
      if (item?.data_approval_status === 0) totalMemberPending++;
    });

    return totalMemberPending > 0 ? true : false;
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
                <UDataTable title="HH Update Member List" headerCells={headCells} tableData={[]}>
                  {hhInfo?.length > 0 &&
                    hhInfo?.map((info: any, index: number) => {
                      if (shouldShowHouseHold(info))
                        return (
                          <TableRow key={`${info?.id}_${index}`}>
                            <UTableCell align="center">{index + 1}</UTableCell>
                            <UTableCell align="center">{info?.household_info?.hh_serial_no}</UTableCell>
                            <UTableCell align="center">{info?.general_info?.beneficiary_nic_number}</UTableCell>
                            <UTableCell align="center">{updatedInfoSections(info)}</UTableCell>
                            <UTableCell align="center">
                              <TableActionSection>
                                <ApproveBtn
                                  onClick={() => handleApprovalDisapproval(true, info?.id, FIELD_NAMES.DEFAULT, true)}
                                >
                                  Approve
                                </ApproveBtn>
                                <RejectBtn
                                  onClick={() => handleApprovalDisapproval(false, info?.id, FIELD_NAMES.DEFAULT)}
                                >
                                  Reject
                                </RejectBtn>
                              </TableActionSection>
                            </UTableCell>
                          </TableRow>
                        );

                      return null;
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

export const UCreateFieldSectionTextArea = styled(UCreateFieldSection)`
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
