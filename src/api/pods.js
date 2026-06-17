import { apiClient } from './client';

export const uploadPod = async ({ deliveryId, image, customerSignature }) => {
  const formData = new FormData();
  formData.append('deliveryId', deliveryId);
  if (image) {
    formData.append('image', image);
  }
  if (customerSignature) {
    formData.append('customerSignature', customerSignature);
  }

  const res = await apiClient.post('/pods/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  
  return res.data;
};
