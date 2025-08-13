import { APIResponse } from 'src/types/api-response.type';

export const handleOnClick = async (
  inputMethod: () => Promise<any>,
  getMethod: () => Promise<any>,
): Promise<APIResponse> => {
  const response: APIResponse = await inputMethod();
  if (response.status) {
    await getMethod();
  }
  return response;
};
