import React from "react";
import { FaRobot, FaUserGraduate } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const DashBoard = () => {
  const navigate=useNavigate();
  return (
    <div className="min-h-screen bg-gray-10 px-6 py-10">

      {/* Header Section */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-blue-900">
          Welcome Back 👋
        </h1>

        <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
          Your Personal <span className="font-semibold text-blue-900">
          AI Interview Coach
          </span>. Practice interviews, simulate real experiences, and improve
          your confidence step by step.
        </p>
      </div>

      {/* Cards Section */}
      <div className="mt-16 grid md:grid-cols-3 gap-5 max-w-5xl mx-auto">

        {/* Practice Card */}
        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 cursor-pointer">
          <div className="bg-blue-100 w-14 h-14 flex items-center justify-center rounded-lg">
            <FaUserGraduate className="text-blue-600 text-2xl" />
          </div>

          <h3 className="mt-6 text-xl font-semibold text-gray-800">
            Practice Session
          </h3>

          <p className="mt-3 text-gray-500">
            Improve your skills with AI-generated interview questions,
            instant feedback, and guided practice sessions.
          </p>

          <button className="mt-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition" onClick={()=>navigate('/question')}>
            Start Practice
          </button>
        </div>

        {/* Mock Interview Card */}
        <div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 cursor-pointer">
          <div className="bg-purple-100 w-14 h-14 flex items-center justify-center rounded-lg">
            <FaRobot className="text-purple-600 text-2xl" />
          </div>

          <h3 className="mt-6 text-xl font-semibold text-gray-800">
            Mock Interview
          </h3>

          <p className="mt-3 text-gray-500">
            Experience real interview simulations with timer,
            AI evaluation, and performance analytics.
          </p>

          <button className="mt-6 bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700 transition"onClick={()=>navigate('/mock')}>
            Start Mock
          </button>
        </div>


<div className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-300 cursor-pointer">

  {/* Icon */}
  <div className="bg-green-100 w-14 h-14 flex items-center justify-center rounded-lg">
    <FaHistory className="text-green-600 text-2xl" />
  </div>

  {/* Title */}
  <h3 className="mt-6 text-xl font-semibold text-gray-800">
    Interview History
  </h3>

  {/* Description */}
  <p className="mt-3 text-gray-500">
    Review your past mock interviews, analyze performance scores,
    track improvement, and revisit previously asked questions.
  </p>

  {/* Button */}
  <button
    className="mt-6 bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition"
    onClick={() => navigate("/history")}
  >
    View History
  </button>

</div>
      </div>
    </div>
  );
};

export default DashBoard;