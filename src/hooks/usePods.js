import { useMutation } from '@tanstack/react-query';
import { uploadPod } from '../api/pods';
import toast from 'react-hot-toast';

export const useUploadPod = () => {
  return useMutation({
    mutationFn: uploadPod,
    onSuccess: () => {
      toast.success('Proof of delivery uploaded successfully');
    },
    onError: (error) => {
      const msg = error.response?.data?.data || error.message || 'Failed to upload POD';
      toast.error(msg);
    },
  });
};
