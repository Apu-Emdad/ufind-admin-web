import { findMismatchesColumn } from 'src/utils/find-data-mismatches';
import { FIELD_NAMES } from './hh-info-types';

export function getApprovalChangesUpdatedData(data: any = {}, dataValues: any) {
  const mismatchesDataList = [];

  if (dataValues?.isMultipleDataApproval) {
    const currentHHInfoData = dataValues?.currentHHInfo[0];

    const previous_data = currentHHInfoData?.household_info?.member_info;
    const current_data = currentHHInfoData?.household_info_apply?.member_info_apply;

    if (
      currentHHInfoData &&
      currentHHInfoData?.household_info_apply &&
      currentHHInfoData?.household_info_apply?.member_info_apply?.length > 0
    ) {
      for (const data of currentHHInfoData.household_info_apply.member_info_apply) {
        const previousMemberInfo = previous_data?.filter(
          (item: any) => item?.beneficiary_uuid === data?.beneficiary_uuid,
        );
        const currentMemberInfo = current_data?.filter(
          (item: any) => item?.beneficiary_uuid === data?.beneficiary_uuid,
        );

        const mismatches = findMismatchesColumn(previousMemberInfo[0], currentMemberInfo[0]);
        mismatchesDataList.push({
          ...mismatches,
          data_approval_status: dataValues?.approve,
          live_data_uuid: data?.live_data_uuid,
          comment: dataValues?.comment !== '' ? dataValues?.comment : '',
        });
      }
    }

    data.household_info_apply = { ...dataValues?.currentHHInfo[0]?.household_info_apply };
    data.household_info_apply.member_info_apply = mismatchesDataList;
    data.apply_status = true;
  } else if (
    dataValues?.memberInfoMismatches &&
    (dataValues?.currentFieldName === FIELD_NAMES.DEFAULT || dataValues?.currentFieldName === FIELD_NAMES.MEMBER) &&
    !dataValues?.isMultipleDataApproval
  ) {
    data.household_info_apply = { ...dataValues?.currentHHInfo[0]?.household_info_apply };
    data.household_info_apply.member_info_apply = [];
    data.household_info_apply.member_info_apply.push({
      data_approval_status: dataValues?.approve,
      live_data_uuid: dataValues?.memberInfoApplyData?.live_data_uuid,
      comment: dataValues?.comment !== '' ? dataValues?.comment : '',
      ...dataValues?.memberInfoMismatches,
    });

    if (dataValues?.checkForMismatches('memberInfoMismatches')) {
      data.apply_status = false;
    } else {
      data.apply_status = true;
    }
  }

  return data;
}

/*
 * @title {Previous logic}, remove when everything works fine
 */

// if (isMultipleDataApproval) {
//   const currentHHInfoData = currentHHInfo[0];

//   const previous_data = currentHHInfoData?.household_info?.member_info;
//   const current_data = currentHHInfoData?.household_info_apply?.member_info_apply;

//   if (
//     currentHHInfoData &&
//     currentHHInfoData?.household_info_apply &&
//     currentHHInfoData?.household_info_apply?.member_info_apply?.length > 0
//   ) {
//     for (const data of currentHHInfoData.household_info_apply.member_info_apply) {
//       const previousMemberInfo = previous_data?.filter(
//         (item: any) => item?.beneficiary_uuid === data?.beneficiary_uuid,
//       );
//       const currentMemberInfo = current_data?.filter(
//         (item: any) => item?.beneficiary_uuid === data?.beneficiary_uuid,
//       );

//       const mismatches = findMismatchesColumn(previousMemberInfo[0], currentMemberInfo[0]);
//       mismatchesDataList.push({
//         ...mismatches,
//         data_approval_status: approve,
//         live_data_uuid: data?.live_data_uuid,
//         comment: comment !== '' ? comment : '',
//       });
//     }
//   }

//   data.household_info_apply = { ...currentHHInfo[0]?.household_info_apply };
//   data.household_info_apply.member_info_apply = mismatchesDataList;
//   data.apply_status = true;
// } else if (
//   memberInfoMismatches &&
//   (currentFieldName === FIELD_NAMES.DEFAULT || currentFieldName === FIELD_NAMES.MEMBER) &&
//   !isMultipleDataApproval
// ) {
//   data.household_info_apply = { ...currentHHInfo[0]?.household_info_apply };
//   data.household_info_apply.member_info_apply = [];
//   data.household_info_apply.member_info_apply.push({
//     data_approval_status: approve,
//     live_data_uuid: memberInfoApplyData?.live_data_uuid,
//     comment: comment !== '' ? comment : '',
//     ...memberInfoMismatches,
//   });

//   if (checkForMismatches('memberInfoMismatches')) {
//     data.apply_status = false;
//   } else {
//     data.apply_status = true;
//   }
// }
