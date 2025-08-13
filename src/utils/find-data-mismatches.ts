/* eslint-disable no-prototype-builtins */
const excludeKeys: string[] = [
  'id',
  'updated_at',
  'uuid',
  'member_file_type',
  'member_file_date',
  'general_info_uuid',
  'updater_uuid',
  'ui_created_at',
  'ui_updated_at',
  'medical_records_file_name',
  'medical_records_file_type',
  'medical_records_file_date',
  'dialysis_report_file_name',
  'dialysis_report_file_type',
  'dialysis_report_file_date',
  'id_front_file_name',
  'id_front_file_type',
  'id_front_file_date',
  'id_back_file_name',
  'id_back_file_type',
  'data_approval_status',
  'member_file_name',
  'right_photo_file_name',
  'right_photo_file_type',
  'right_photo_file_date',
  'image_floor_type',
  'image_floor_date',
  'house_roof_img_type',
  'house_roof_img_date',
  'file_type',
  'file_date',
  'file_name',
  'image_floor_name',
  'house_roof_img_name',
  'id_back_file_date',
  // 'vehicles_type',
  'number_of_vehicles',
  'quantity_of_machinery_type',
  'machinery_type',
  'animal_husbandry_type_number',
  'animal_husbandry_livestock_type',
  'animal_husbandry_livestock_type',
  'nic_front_file_name',
  'nic_front_file_type',
  'nic_front_file_date',
  'nic_back_file_name',
  'nic_back_file_type',
  'nic_back_file_date',
  'data_verification_date',
  'machinary_owned_img_url',
  'machinary_owned_name',
  'machinary_owned_type',
  'machinary_owned_date',
  'left_photo_file_name',
  'left_photo_file_type',
  'left_photo_file_date',
  'income_lost',
  'family_monthly_income',
  'family_monthly_expenses',
  'monthly_fuel_amount_type',
  // 'monthly_fuel_amount',
  'cooking_fuel_type_amount',
  'samurdhi_benefit_value',
  'merchant_user_id',
];

function findMismatchesColumn(obj1: any, obj2: any) {
  const mismatches: any = {};

  for (const key in obj1) {
    if (
      obj1.hasOwnProperty(key) &&
      !excludeKeys.includes(key) &&
      obj2[key] !== 'null' &&
      obj2[key] !== '0' &&
      obj2[key] !== 0 &&
      obj2[key] !== ''
    ) {
      if (obj1[key] !== obj2[key]) {
        mismatches[key] = obj2[key];
      }
    }
  }

  return mismatches;
}

function getDifferingKeysMap(obj1: any, obj2: any) {
  if (obj2.data_submit_status === 1 && obj2.data_approval_status === 1) return null;

  const differingKeysMap: any = {};

  for (const key in obj1) {
    if (
      obj1.hasOwnProperty(key) &&
      obj2.hasOwnProperty(key) &&
      !excludeKeys.includes(key) &&
      obj2[key] !== 'null' &&
      obj2[key] !== '0' &&
      obj2[key] !== 0 &&
      obj2[key] !== ''
    ) {
      if (obj1[key] !== obj2[key]) {
        differingKeysMap[key] = key;
      }
    }
  }

  return differingKeysMap;
}

function getDifferingKeysMapMultiple(obj1: any, obj2: any) {
  const keys = [];
  for (const dataObject of obj2) {
    const firstObject = obj1.filter((item: any) => item?.beneficiary_uuid === dataObject?.beneficiary_uuid);

    if (firstObject) {
      const diffKeys = getDifferingKeysMap(firstObject[0], dataObject);
      keys.push({ ...diffKeys, beneficiary_uuid: dataObject.beneficiary_uuid, name: dataObject?.full_name });
    }
  }

  return keys;
}

export { findMismatchesColumn, getDifferingKeysMap, getDifferingKeysMapMultiple };
