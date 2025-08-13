import { Control } from 'react-hook-form';
import SCIDropDownSearch from 'src/plugins/sci-dropdown-search';

type GeoSearchProps = {
  setValue?: React.Dispatch<React.SetStateAction<any>>;
  optionLabel: string;
  keyValue: string;
  label: string;
  optional?: object;
  name?: string;
  control?: Control<any>;
  property?: string;
};

const GeoSearch = ({ setValue, optional, optionLabel, keyValue, label, name, control, property }: GeoSearchProps) => {
  const base_url = 'https://nominatim.openstreetmap.org/';

  return (
    <SCIDropDownSearch
      base_url={base_url}
      optionLabel={optionLabel}
      keyValue={keyValue}
      label={label}
      optional={optional}
      name={name}
      control={control}
      setValue={setValue as React.Dispatch<React.SetStateAction<any>>}
      property={property}
    />
  );
};

export default GeoSearch;

/* 
The component <SCIDropDownSearch /> inherits all the props along with the base_url

<GeoSearch /> props
1. setValue=> required: no; type: a useState function; use this prop to read the value each time you change the input
2. optionLabel=> required: yes; type: string; optionLabel must indicate one of the properties of incoming object. The properties will be displayed as the options
3.  keyValue=> required: yes; type: string; keyValue must indicate one of unique the properties of incoming object. 
4. label=>  required: yes; type: string; It'll display the label of <GeoSearch/> component .
5. optional=> required: no; type: object; Provides additional params to the api URL
6. name=> required: no; type: string; To read value from react hook form  
7. control=> required: no; type:Control<any> ; To provide control props in <Controller> coming from react hook form
8. property=> required: no; type:string ; if provided, the component will return the value of the property instead of the entire object




*/
