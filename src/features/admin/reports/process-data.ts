function processExcelData(data: any[]) {
  const income = [];
  const asset = [];
  const medical = [];
  const family = [];
  const education = [];
  const houseHoldInfo = [];

  for (const item of data) {
    const generalData = {
      hh_id: item?.general_info?.hh_number,
      nic_number: item?.general_info?.beneficiary_nic_number,
      name: item?.general_info?.beneficiary_name,
      phone_number: item?.general_info?.contact_number,
    };

    if (item?.asset_applay !== null) {
      asset.push({
        ...generalData,
        ...item?.asset_applay,
      });
    }

    if (item?.education_applay && item?.education_applay.length > 0) {
      education.push({
        ...generalData,
        ...item?.education_applay[0],
      });
    }

    if (item?.general_info_applay !== null) {
      family.push({
        ...generalData,
        ...item?.general_info_applay,
      });
    }

    if (item?.income_applay !== null) {
      income.push({
        ...generalData,
        ...item?.income_applay,
      });
    }

    if (item?.medical_applay !== null) {
      medical.push({
        ...generalData,
        ...item?.medical_applay,
      });
    }

    if (item?.household_info_applay !== null) {
      houseHoldInfo.push({
        ...generalData,
        ...item?.household_info?.member_info_apply,
      });
    }
  }

  return { income, asset, medical, family, education, houseHoldInfo };
}

function processExcellDataForMemberInfo(data: any) {
  const updatedDataValues = [];

  for (const value of data) {
    if (value && value.household_info_apply !== null) {
      // household_info must be changed with household_info_applay later
      const { member_info_apply, ...other_infos } = value && value.household_info_apply;

      if (member_info_apply && member_info_apply?.length > 0) {
        for (const member of member_info_apply) {
          updatedDataValues.push({
            ...other_infos,
            ...member,
            member_comment: member?.comment,
            full_name: member?.full_name,
            nic_number: member?.nic_number,
          });
        }
      }
    }
  }

  return updatedDataValues;
}

export { processExcelData, processExcellDataForMemberInfo };
