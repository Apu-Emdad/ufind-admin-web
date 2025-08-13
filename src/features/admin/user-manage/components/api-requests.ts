const getApiRequestData = async <T>(
  apiServiceMethod: (...args: any[]) => any,
  responseSetter: (...args: any[]) => any,
  ...args: any
) => {
  try {
    let response;
    console.log('args: ', args);
    if (args) {
      response = await apiServiceMethod(...args);
    } else {
      response = await apiServiceMethod();
    }

    responseSetter((response?.data?.data as T[]) || []);
    console.log('called in api requests');
  } catch (error) {
    console.error('Error fetching provinces:', error);
  }
};

export { getApiRequestData };
