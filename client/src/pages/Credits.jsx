import React, { useState, useEffect } from "react";
import { dummyPlans } from "../assets/assets"; // ✅ Corrected path
import Loading from "./Loading";

const Credits = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPlans = async () => {
    setPlans(dummyPlans);
    setLoading(false);
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  if (loading) return <Loading />;

  return (
    <div className="max-w-7xl h-screen overflow-y-scroll mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h2 className="text-3xl font-semibold text-center mb-10 xl:mt-30 text-gray-800 dark:text-white">
        Credit Plans
      </h2>
      <div className="flex flex-wrap justify-center gap-8">
        {plans.map((plan) => (
          <div
            key={plan._id}
            className={`border border-gray-200 dark:border-gray-600 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 min-w-[300px] flex flex-col backdrop-blur-sm ${
              plan._id === "pro"
                ? "bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/30 dark:to-blue-900/30 border-purple-300 dark:border-purple-500"
                : "bg-white/80 dark:bg-gray-800/80"
            }`}
          >
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {plan.name}
            </h3>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400 mb-4">
              ${plan.price}
            </p>
            <span className="text-base font-normal text-gray-600 dark:text-gray-300">
              / {plan.credits} credits
            </span>
            <ul className="list-disc list-inside text-sm text-gray-700 dark:text-gray-300 space-y-1 mt-3">
              {plan.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
            <div>
              <button className="mt-6 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-medium py-2 px-4 rounded-lg transition-all duration-200 cursor-pointer hover:shadow-lg transform hover:-translate-y-0.5">
                Buy Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Credits;
