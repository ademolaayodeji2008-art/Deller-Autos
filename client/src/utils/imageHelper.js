// Helper to get full image URL
export const getImageUrl = (imagePath) => {
  if (!imagePath) return 'https://via.placeholder.com/400x300?text=Car+Image';
  
  // If it's already a full URL, return as is
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // If it's a relative path, prepend the API URL
  const API_URL = process.env.REACT_APP_API_URL || '';
  return API_URL ? `${API_URL}${imagePath}` : imagePath;
};
