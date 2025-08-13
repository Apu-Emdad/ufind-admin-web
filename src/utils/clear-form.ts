import { UseFormReset, UseFormGetValues } from 'react-hook-form';

export const clearForm = <T extends Record<string, any>>(reset: UseFormReset<T>, getValues: UseFormGetValues<T>) => {
  const currentValues = getValues();
  const emptyValues = Object.keys(currentValues).reduce((acc, key) => {
    acc[key as keyof T] = '' as any;
    return acc;
  }, {} as Partial<T>);

  reset(emptyValues as any);
};
