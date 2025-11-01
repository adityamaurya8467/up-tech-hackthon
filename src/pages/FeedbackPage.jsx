import React, { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FaStar, FaCheck } from "react-icons/fa";
import DarkModeToggle from "../components/DarkModeToggle";
import { DarkModeContext } from "../context/DarkModeContext";

const FeedbackPage = () => {
  const { darkMode } = useContext(DarkModeContext);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    // navigate after short delay
    setTimeout(() => {
      navigate("/emotion-detector");
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-6 relative">
      <div className="absolute top-4 right-4">
        <DarkModeToggle />
      </div>

      <div
        className={`w-full max-w-md p-8 rounded-2xl shadow-xl transition-all duration-300 ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <div className="flex justify-center mb-6">
          <div className="p-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500">
            <FaStar className="text-white text-3xl" />
          </div>
        </div>

        <h1 className="text-2xl font-bold text-center mb-6">
          Your Feedback Matters
        </h1>

        {submitted ? (
          <div className="flex flex-col items-center justify-center py-8">
            <div className="p-4 rounded-full bg-green-500 mb-4">
              <FaCheck className="text-white text-3xl" />
            </div>
            <p className="text-lg font-medium">Thank You!</p>
            <p className="text-sm opacity-75 mt-2">
              Your feedback helps us improve Myra
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Rating */}
            <div>
              <label className="block text-sm font-medium mb-2">
                How would you rate your experience with Myra?
              </label>
              <div className="flex justify-center space-x-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    className="text-3xl transition-colors"
                  >
                    <FaStar
                      className={
                        star <= rating ? "text-yellow-400" : "text-gray-300"
                      }
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Feedback Text */}
            <div>
              <label className="block text-sm font-medium mb-2">
                Tell us more about your experience
              </label>
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className={`w-full px-4 py-3 rounded-lg border ${
                  darkMode
                    ? "bg-gray-700 border-gray-600"
                    : "bg-gray-50 border-gray-300"
                } focus:outline-none focus:ring-2 focus:ring-purple-500`}
                rows="4"
                placeholder="Share your thoughts..."
              ></textarea>
            </div>

            {/* Feature checkboxes */}
            <div className="space-y-2">
              <label className="block text-sm font-medium mb-2">
                What features did you like most?
              </label>
              <div className="space-y-2">
                {[
                  "Emotion detection",
                  "Personalized responses",
                  "Music recommendations",
                  "Alarm setting",
                ].map((feature) => (
                  <label key={feature} className="flex items-center">
                    <input type="checkbox" className="mr-2" />
                    <span>{feature}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
            >
              Submit Feedback
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default FeedbackPage;
