import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { FIELD_TYPES, FIELDTYPE } from './hh-info-types';
import { isParsableJSON } from './json-parsable';

const conditionalKeys: any = {
  lost_income_6_month: 'income_lost',
  have_owns_vehicles: 'number_of_vehicles,vehicles_type',
  have_economic_machinery: 'machinery_type',
  have_animal_husbandry_livestock: 'animal_husbandry_type_number,animal_husbandry_livestock_type',
};

const redirectedFieldName: any = {
  member_img_url: 'member_photo',
  medical_records_img: 'medical_records',
  samurdhi_bank_account_no: 'samurdhi_account',
  samurdhi_benefit_value: 'samurdhi_amount',
  has_electricity: 'electricity_consumer',
  income_category: 'monthly_income',
  expenses_category: 'monthly_expenses',
  hh_serial_no: 'member_serial_no',
  nic_number: 'id_card_no',
  nic_front_img_url: 'id_front_photo',
  nic_back_img_url: 'id_back_photo',
};

export const getDropdownOptionValueList = (
  langKey: string,
  key: string,
  data: any = [],
  values: any = null,
  type: FIELDTYPE = FIELD_TYPES.DROPDOWN,
  dataInfoKeySuffix = '',
  dropdownValues: any,
  updatedInfoDataKeyName: any,
  popupModalData: any,
  imageUrls: any,
  handleImagePopupOpen: any,
) => {
  let updatedValues = values;

  if (!values && type === FIELD_TYPES.DROPDOWN) return 'N/A';

  if (key === 'monthly_fuel_amount' && isParsableJSON(values)) {
    /*
      Had to manage specifically for this
      monthly_fuel_amount: "[{\"3\" :\"5\"},{\"2\" :\"5,1,2,3\"}]"
    */
    const data = JSON.parse(values);

    if (Array.isArray(data) && data?.length > 0) {
      updatedValues = data[1][2];
    }

    if (Array.isArray(data) && data?.length === 0) return 'N/A';
  }

  // if is inside conditionalKeys
  if (conditionalKeys[key] && type === FIELD_TYPES.DROPDOWN) {
    if (updatedValues !== 1 && typeof updatedValues === 'string' && !updatedValues.toString().includes(','))
      return 'N/A';
    // has some nested values
    const childObj = conditionalKeys[key];

    if (childObj.includes(',')) {
      const childObjValues = childObj.split(',');
      const options = dropdownValues[langKey][`${childObjValues[1]}_${type}`]?.options;

      // exm: asset / asset_applay
      const dataKeyName =
        dataInfoKeySuffix === '' ? updatedInfoDataKeyName : `${updatedInfoDataKeyName}_${dataInfoKeySuffix}`;
      let optionsData = popupModalData[dataKeyName][childObjValues[0]];

      optionsData = JSON.parse(optionsData);

      if (!optionsData || optionsData?.length === 0) return 'N/A';
      const dataValues: { value: any; quantity: unknown }[] = [];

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

      if (!dataValues || dataValues?.length === 0) return 'No Data';

      return (
        <TableContainer component={Paper} sx={{ minWidth: 'fit-content' }}>
          <Table sx={{ minWidth: 'fit-content' }} size="small" aria-label="a dense table">
            <TableHead>
              <TableRow>
                <TableCell>Name </TableCell>
                <TableCell align="right"> Quantity </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {dataValues &&
                dataValues?.map((row: any, index: any) => (
                  <TableRow key={`${row.value}_${index}`} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell component="th" scope="row">
                      {row.value}
                    </TableCell>
                    <TableCell align="right"> {row?.quantity} </TableCell>
                  </TableRow>
                ))}
            </TableBody>
          </Table>
        </TableContainer>
      );
    } else {
      const options = dropdownValues[langKey][`${childObj}_dropdown`]?.options;
      const dataList = data[childObj];

      const dataValues = [];

      if (dataList?.includes(',')) {
        const optionsData = dataList.split(',');

        for (const value of optionsData) {
          const data = options?.filter((item: any) => item?.value === value);
          if (data && data?.length > 0) dataValues.push(data[0]?.title);
        }
      } else {
        if (!options) {
          dataValues.push(dataList);
        } else {
          const data = options?.filter((item: any) => item?.value === dataList);

          if (data && data?.length > 0) dataValues.push(data[0]?.title);
        }
      }

      return dataValues && dataValues.length > 0 ? dataValues.join(', ') : '';
    }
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

  if (
    dropdownValues[langKey][`${key}_${type}`]?.options ||
    (updatedValues && typeof updatedValues === 'string' && updatedValues.split(','))
  ) {
    let keyValue = key;

    if (redirectedFieldName[key]) {
      keyValue = redirectedFieldName[key];
    }

    const dropdownValueList: any[] = [];
    const options = dropdownValues[langKey][`${keyValue}_${type}`]?.options;

    if (typeof updatedValues === 'string' && (updatedValues as string).includes(',')) {
      const requestedValues = (updatedValues as string).split(',');
      for (const value of requestedValues) {
        const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(value));
        if (data) dropdownValueList.push(data[0]?.title);
      }
    } else {
      if (dropdownValues[langKey][`${keyValue}_${type}`]?.options?.length === 0 && typeof updatedValues === 'number')
        return updatedValues;

      const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(updatedValues));

      if (data && data.length > 0) dropdownValueList.push(data[0]?.title);
    }

    return dropdownValueList && dropdownValueList.length > 0
      ? dropdownValueList.map((value, index) => (
          <p key={index} title={value}>
            {value}
          </p>
        ))
      : updatedValues;
  }

  if (updatedValues == null || updatedValues == '') return 'N/A';

  if (type === FIELD_TYPES.DROPDOWN && updatedValues !== null)
    return updatedValues &&
      (updatedValues as string).length > 50 &&
      /\bimage\b|\.png|\.jpg|\.jpeg|\.gif/i.test(updatedValues) &&
      (updatedValues as string).startsWith('http') ? (
      <p title={updatedValues}>{(updatedValues as string).slice(0, 50)}...</p>
    ) : (
      updatedValues
    );

  return 'N/A';
};

/* Previous working file */ // Remove, when all are working fine
// let updatedValues = values;

//     if (!values && type === FIELD_TYPES.DROPDOWN) return 'N/A';

//     if (key === 'monthly_fuel_amount' && isParsableJSON(values)) {
//       /*
//         Had to manage specifically for this
//         monthly_fuel_amount: "[{\"3\" :\"5\"},{\"2\" :\"5,1,2,3\"}]"
//       */
//       const data = JSON.parse(values);

//       if (Array.isArray(data) && data?.length > 0) {
//         updatedValues = data[1][2];
//       }

//       if (Array.isArray(data) && data?.length === 0) return 'N/A';
//     }
//     // if is inside conditionalKeys
//     if (conditionalKeys[key] && type === FIELD_TYPES.DROPDOWN) {
//       if (updatedValues !== 1 && typeof updatedValues === 'string' && !updatedValues.toString().includes(','))
//         return 'N/A';
//       // has some nested values
//       const childObj = conditionalKeys[key];

//       if (childObj.includes(',')) {
//         const childObjValues = childObj.split(',');
//         const options = dropdownValues[langKey][`${childObjValues[1]}_${type}`]?.options;

//         // exm: asset / asset_applay
//         const dataKeyName =
//           dataInfoKeySuffix === '' ? updatedInfoDataKeyName : `${updatedInfoDataKeyName}_${dataInfoKeySuffix}`;
//         let optionsData = popupModalData[dataKeyName][childObjValues[0]];

//         optionsData = JSON.parse(optionsData);

//         if (!optionsData || optionsData?.length === 0) return 'N/A';
//         const dataValues: { value: any; quantity: unknown }[] = [];

//         for (const value of optionsData) {
//           for (const [key, item] of Object.entries(value)) {
//             const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(key));
//             if (data)
//               dataValues.push({
//                 value: data[0]?.title,
//                 quantity: item,
//               });
//           }
//         }

//         if (!dataValues || dataValues?.length === 0) return 'No Data';

//         return (
//           <TableContainer component={Paper} sx={{ minWidth: 'fit-content' }}>
//             <Table sx={{ minWidth: 'fit-content' }} size="small" aria-label="a dense table">
//               <TableHead>
//                 <TableRow>
//                   <TableCell>Name</TableCell>
//                   <TableCell align="right">Quantity</TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {dataValues &&
//                   dataValues?.map((row: any, index: any) => (
//                     <TableRow key={`${row.value}_${index}`} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
//                       <TableCell component="th" scope="row">
//                         {row.value}
//                       </TableCell>
//                       <TableCell align="right">{row?.quantity}</TableCell>
//                     </TableRow>
//                   ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         );
//       } else {
//         const options = dropdownValues[langKey][`${childObj}_dropdown`]?.options;
//         const dataList = data[childObj];

//         const dataValues = [];

//         if (dataList?.includes(',')) {
//           const optionsData = dataList.split(',');

//           for (const value of optionsData) {
//             const data = options?.filter((item: any) => item?.value === value);
//             if (data && data?.length > 0) dataValues.push(data[0]?.title);
//           }
//         } else {
//           if (!options) {
//             dataValues.push(dataList);
//           } else {
//             const data = options?.filter((item: any) => item?.value === dataList);

//             if (data && data?.length > 0) dataValues.push(data[0]?.title);
//           }
//         }

//         return dataValues && dataValues.length > 0 ? dataValues.join(', ') : '';
//       }
//     }

//     if (type === FIELD_TYPES.TITLE) {
//       if (redirectedFieldName[key]) {
//         // if the field name has no title regarding, we must show its related
//         return dropdownValues[langKey][`${redirectedFieldName[key]}_${type}`]?.options[0]?.title;
//       }

//       if (
//         dropdownValues[langKey][`${key}_${type}`]?.options[0]?.title === '' ||
//         !dropdownValues[langKey][`${key}_${type}`]?.options
//       )
//         return key;
//       else return dropdownValues[langKey][`${key}_${type}`]?.options[0]?.title;
//     }

//     const validExtensions = /\.(jpg|jpeg|png|gif|bmp|webp)$/i;

//     // N/A = "Title Values for field"
//     if (values && /\bimage\b|\.png|\.jpg|\.jpeg|\.gif/i.test(values) && validExtensions.test(values)) {
//       const identifier = (values as string).split('.')[0]; // Extract the identifier before the file extension
//       if (imageUrls[identifier]) {
//         return (
//           <img
//             style={{ cursor: 'pointer' }}
//             src={imageUrls[identifier]}
//             onClick={() => handleImagePopupOpen(imageUrls[identifier])}
//             alt=""
//             width={'100px'}
//             height={'100px'}
//           />
//         );
//       }
//       return 'N/A | Image Format Not Supported.';
//     }

//     if (
//       dropdownValues[langKey][`${key}_${type}`]?.options ||
//       (updatedValues && typeof updatedValues === 'string' && updatedValues.split(','))
//     ) {
//       let keyValue = key;

//       if (redirectedFieldName[key]) {
//         keyValue = redirectedFieldName[key];
//       }

//       const dropdownValueList: any[] = [];
//       const options = dropdownValues[langKey][`${keyValue}_${type}`]?.options;

//       if (typeof updatedValues === 'string' && (updatedValues as string).includes(',')) {
//         const requestedValues = (updatedValues as string).split(',');
//         for (const value of requestedValues) {
//           const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(value));
//           if (data) dropdownValueList.push(data[0]?.title);
//         }
//       } else {
//         if (dropdownValues[langKey][`${keyValue}_${type}`]?.options?.length === 0 && typeof updatedValues === 'number')
//           return updatedValues;

//         const data = options?.filter((dataObj: any) => Number(dataObj.value) === Number(updatedValues));

//         if (data && data.length > 0) dropdownValueList.push(data[0]?.title);
//       }

//       return dropdownValueList && dropdownValueList.length > 0
//         ? dropdownValueList.map((value, index) => (
//           <p key={index} title={value}>
//             {value}
//           </p>
//         ))
//         : updatedValues;
//     }

//     if (updatedValues == null || updatedValues == '') return 'N/A';

//     if (type === FIELD_TYPES.DROPDOWN && updatedValues !== null)
//       return updatedValues &&
//         (updatedValues as string).length > 50 &&
//         /\bimage\b|\.png|\.jpg|\.jpeg|\.gif/i.test(updatedValues) &&
//         (updatedValues as string).startsWith('http') ? (
//         <p title={updatedValues}>{(updatedValues as string).slice(0, 50)}...</p>
//       ) : (
//         updatedValues
//       );

//     return 'N/A';
