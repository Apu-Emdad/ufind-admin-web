export const fetchAllImages = async (
  data: any,
  data_apply: any,
  userService: IUserApplyService,
  setImageUrlList: (data: any) => void,
) => {
  const imageMap: any = {};
  const validExtensions = /\.(jpg|jpeg|png|gif|bmp|webp)$/i;

  // Recursive function to find all image URLs in the object
  const findImageUrls = (obj: any) => {
    for (const key in obj) {
      if (obj[key] !== null && typeof obj[key] === 'string' && obj[key].includes('undefined')) continue;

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
        const response = await userService.image(filename as string);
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
  setImageUrlList(imageObject);
};
