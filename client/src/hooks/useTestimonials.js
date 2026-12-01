import { useCallback, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getTestimonialsApi,
  createTestimonialApi,
} from "../services/testimonialApi.js";
import {
  setTestimonialsLoading,
  setTestimonials,
  addTestimonial,
  setSubmittingTestimonial,
  setTestimonialsError,
} from "../Redux/testimonialSlice.js";
import showToast from "../utils/showToast.js";

export function useTestimonials() {
  const dispatch = useDispatch();
  const { items, avgRating, loading, submitting, error } = useSelector(
    (state) => state.testimonials
  );

  const loadTestimonials = useCallback(async () => {
    try {
      dispatch(setTestimonialsLoading(true));
      const data = await getTestimonialsApi();
      dispatch(setTestimonials(data?.testimonials || []));
    } catch (err) {
      dispatch(
        setTestimonialsError(
          err?.response?.data?.message || "Failed to load reviews"
        )
      );
    } finally {
      dispatch(setTestimonialsLoading(false));
    }
  }, [dispatch]);

  useEffect(() => {
    loadTestimonials();
  }, [loadTestimonials]);

  const submitTestimonial = useCallback(
    async (formData) => {
      try {
        dispatch(setSubmittingTestimonial(true));
        const data = await createTestimonialApi(formData);
        if (data?.testimonial) {
          dispatch(addTestimonial(data.testimonial));
        }
        showToast(data?.message || "Thank you for your review!");
        return true;
      } catch (err) {
        const msg = err?.response?.data?.message || "Failed to submit review";
        dispatch(setTestimonialsError(msg));
        showToast(msg);
        return false;
      } finally {
        dispatch(setSubmittingTestimonial(false));
      }
    },
    [dispatch]
  );

  return {
    testimonials: items,
    avgRating,
    loading,
    submitting,
    error,
    loadTestimonials,
    submitTestimonial,
  };
}