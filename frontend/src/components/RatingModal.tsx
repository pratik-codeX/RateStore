import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import api from '../services/api';
import toast from 'react-hot-toast';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { ratingSchema } from '../utils/validationSchemas';
import { z } from 'zod';

interface RatingModalProps {
  storeId: string;
  storeName: string;
  existingRating: number | null;
  onClose: () => void;
  onSuccess: () => void;
}

type RatingForm = z.infer<typeof ratingSchema>;

const RatingModal: React.FC<RatingModalProps> = ({ storeId, storeName, existingRating, onClose, onSuccess }) => {
  const [hover, setHover] = useState<number>(0);

  const { control, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm<RatingForm>({
    resolver: zodResolver(ratingSchema),
    defaultValues: {
      rating: existingRating || 0
    }
  });

  const currentRating = watch('rating');

  useEffect(() => {
    if (existingRating) {
      setValue('rating', existingRating);
    }
  }, [existingRating, setValue]);

  const onSubmit = async (data: RatingForm) => {
    try {
      if (existingRating) {
        await api.put(`/ratings/${storeId}`, { rating: data.rating });
        toast.success('Rating updated successfully');
      } else {
        await api.post('/ratings', { storeId, rating: data.rating });
        toast.success('Rating submitted successfully');
      }
      onSuccess();
      onClose();
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to submit rating');
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[100] px-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
          <X size={20} />
        </button>
        <h2 className="text-xl font-bold mb-4">Rate {storeName}</h2>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex justify-center space-x-2 my-6">
            <Controller
              name="rating"
              control={control}
              render={({ field }) => (
                <>
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      className={`text-5xl transition-colors ${
                        star <= (hover || field.value) ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                      onClick={() => field.onChange(star)}
                      onMouseEnter={() => setHover(star)}
                      onMouseLeave={() => setHover(0)}
                    >
                      ★
                    </button>
                  ))}
                </>
              )}
            />
          </div>
          
          {errors.rating && <p className="text-red-500 text-center text-sm mb-4 font-medium">{errors.rating.message}</p>}

          <div className="flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">Cancel</button>
            <button 
              type="submit" 
              disabled={isSubmitting || currentRating === 0}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Submitting...' : 'Submit Rating'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default RatingModal;
