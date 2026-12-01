import api from "../api/axios.js";

export async function getTestimonialsApi() {
  try {
    const response = await api.get("/testimonials");
    return response.data;
  } catch (err) {
    console.log("getTestimonials error:", err.response?.data || err.message);
    throw err;
  }
}

export async function createTestimonialApi({
  name,
  orderType = "Verified Customer",
  rating,
  description,
  image = "",
}) {
  try {
    const response = await api.post("/testimonials", {
      name,
      orderType,
      rating: Number(rating),
      description,
      image,
    });
    return response.data;
  } catch (err) {
    console.log("createTestimonial error:", err.response?.data || err.message);
    throw err;
  }
}