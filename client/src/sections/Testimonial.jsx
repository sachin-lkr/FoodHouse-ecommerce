
import { useState } from "react";
import Header from "../components/Header"
import TestimonialCard from "../components/TestimonialCard"

import customer1 from "../assets/customer1.jpg";
import { IoStar } from "react-icons/io5";
import { useTestimonials } from "../hooks/useTestimonials.js";


import { GrPrevious, GrNext } from "react-icons/gr";

// const rating = [
//   {
//     id: 1,
//     name: "Sachin Kumar",
//     image: customer1 ,
//     orderType: "Food Blogger",
//     rat: 3,
//     description:
//       "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
//   },
//   {
//     id: 2,
//     name: "Deepak Bind",
//     image: customer2 ,
//     orderType: "Chef",
//     rat: 5,
//     description:
//       "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!",
//   },
//   {
//     id: 3,
//     name: "Samrat Bind",
//     image: customer3 ,
//     orderType: "Model",
//     rat: 5,
//     description:
//       "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries—always fresh, affordable, and reliable.",
//   },
//   {
//     id: 4,
//     name: "Pankaj Bind",
//     image: customer4 ,
//     orderType: "Fitness Coach",
//     rat: 5,
//     description:
//       "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
//   },
//   {
//     id: 5,
//     name: "Raveena Kumari",
//     image: customer1 ,
//     orderType: "Nutritionist",
//     rat: 5,
//     description:
//       "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.",
//   },
// ];


function Testimonial() {
  const {
    testimonials,
    avgRating,
    loading,
    submitting,
    submitTestimonial,
  } = useTestimonials();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    orderType: "",
    rating: 5,
    description: "",
  });

  const nextSlide = () => {
     if (testimonials.length === 0) return;
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    if (testimonials.length === 0) return;
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const ok = await submitTestimonial(formData);
    if (ok) {
      setFormData({ name: "", orderType: "", rating: 5, description: "" });
      setShowForm(false);
      setCurrentIndex(0);
    }
  };

  return (
   <section>
      <div className="max-w-full mx-auto md:px-20 px-5 md:my-10 py-5">
        <Header title1="Customers" title2="Saying" />

        <div className="flex flex-wrap items-center justify-between gap-4 my-4">
          <div className="flex items-center gap-4">
            {testimonials.length > 0 && (
              <p className="text-sm font-semibold text-gray-700 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-full">
                {avgRating} / 5 ({testimonials.length} Reviews)
              </p>
            )}

            <button
              type="button"
              onClick={() => setShowForm((prev) => !prev)}
              className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-semibold px-4 py-2 rounded-full transition cursor-pointer"
            >
              {showForm ? "Cancel" : "Share Feedback"}
            </button>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={prevSlide}
              className="bg-zinc-100 rounded-full p-3 hover:scale-105 transition cursor-pointer"
            >
              <GrPrevious />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              className="bg-zinc-100 rounded-full p-3 hover:scale-110 transition cursor-pointer"
            >
              <GrNext />
            </button>
          </div>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="bg-gray-50 border border-gray-200 rounded-2xl p-5 mb-6 max-w-xl shadow-sm space-y-4"
          >
            <h3 className="text-lg font-bold text-gray-800">
              Share Your Experience
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Your Name *"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                className="border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
              />

              <input
                type="text"
                placeholder="Role (e.g. Chef, Regular Buyer)"
                value={formData.orderType}
                onChange={(e) =>
                  setFormData({ ...formData, orderType: e.target.value })
                }
                className="border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-700">
                Your Rating:
              </span>
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setFormData({ ...formData, rating: star })}
                  className="text-2xl cursor-pointer focus:outline-none"
                >
                  <IoStar
                    className={
                      star <= formData.rating
                        ? "text-yellow-400"
                        : "text-gray-300"
                    }
                  />
                </button>
              ))}
            </div>

            <textarea
              required
              rows="3"
              maxLength={500}
              placeholder="Write your feedback..."
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
            />

            <button
              type="submit"
              disabled={submitting}
              className="bg-orange-500 hover:bg-orange-600 disabled:bg-gray-400 text-white text-sm font-semibold px-5 py-2 rounded-full transition cursor-pointer"
            >
              {submitting ? "Submitting..." : "Submit Feedback"}
            </button>
          </form>
        )}

        {loading ? (
          <p className="text-gray-500 py-8">Loading customer reviews...</p>
        ) : testimonials.length === 0 ? (
          <p className="text-gray-500 py-8">
            No reviews yet. Be the first to rate us!
          </p>
        ) : (
          <div className="overflow-hidden pt-3 pb-6 md:pl-8">
            <div
              className="flex gap-10 transition-transform duration-500"
              style={{ transform: `translateX(-${currentIndex * 400}px)` }}
            >
              {testimonials.map((item) => (
                <TestimonialCard
                  key={item._id}
                  name={item.name}
                  image={item.image || customer1}
                  orderType={item.orderType}
                  rating={item.rating}
                  description={item.description}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export default Testimonial;
