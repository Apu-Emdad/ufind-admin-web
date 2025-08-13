export const checkIsMobileView = (minWidth = 991) => {
  if (window.innerWidth <= minWidth) return true;
  return false;
};
