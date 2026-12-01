import { createSlice } from "@reduxjs/toolkit";

const calculateAvg = (items) => {
  if (!Array.isArray(items) || items.length === 0) return 0;
  const sum = items.reduce((acc, item) => acc + (Number(item.rating) || 0), 0);
  return Number((sum / items.length).toFixed(1));
};

const initialState = {
  items: [],
  avgRating: 0,
  loading: false,
  submitting: false,
  error: null,
};

export const testimonialSlice = createSlice({
  name: "testimonials",
  initialState,
  reducers: {
    setTestimonialsLoading: (state, action) => {
      state.loading = action.payload;
    },
    setTestimonials: (state, action) => {
      const list = Array.isArray(action.payload) ? action.payload : [];
      state.items = list;
      state.avgRating = calculateAvg(list);
      state.error = null;
    },
    addTestimonial: (state, action) => {
      if (!action.payload) return;
      state.items = [action.payload, ...state.items];
      state.avgRating = calculateAvg(state.items);
    },
    setSubmittingTestimonial: (state, action) => {
      state.submitting = action.payload;
    },
    setTestimonialsError: (state, action) => {
      state.error = action.payload || null;
    },
  },
});

export const {
  setTestimonialsLoading,
  setTestimonials,
  addTestimonial,
  setSubmittingTestimonial,
  setTestimonialsError,
} = testimonialSlice.actions;

export default testimonialSlice.reducer;