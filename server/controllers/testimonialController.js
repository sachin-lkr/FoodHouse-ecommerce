import { Testimonial } from "../models/Testimonial.js";

// GET /api/v1/testimonials
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isApproved: true })
      .sort({ createdAt: -1 })
      .limit(20);

    const totalReviews = testimonials.length;
    const avgRating =
      totalReviews > 0
        ? Number(
            (
              testimonials.reduce((sum, item) => sum + item.rating, 0) /
              totalReviews
            ).toFixed(1)
          )
        : 0;

    return res.status(200).json({
      success: true,
      count: totalReviews,
      avgRating,
      testimonials,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch testimonials",
      error: error.message,
    });
  }
};

// POST /api/v1/testimonials
export const createTestimonial = async (req, res) => {
  try {
    const { name, orderType, rating, description, image } = req.body;

    if (!name || !description || !rating) {
      return res.status(400).json({
        success: false,
        message: "Name, rating, and description are required",
      });
    }

    const numericRating = Number(rating);
    if (numericRating < 1 || numericRating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const testimonial = await Testimonial.create({
      name,
      orderType: orderType || "Verified Customer",
      rating: numericRating,
      description,
      image: image || "",
    });

    return res.status(201).json({
      success: true,
      message: "Thank you for your review!",
      testimonial,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to submit review",
      error: error.message,
    });
  }
};