import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  fetchStatistics,
  selectStatistics,
  selectAdminLoading,
} from "../../redux/slices/adminSlice";
import { FiUsers, FiFileText, FiClock, FiCheckCircle } from "react-icons/fi";
import LoadingSpinner from "../../common/LoadingSpinner";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const statistics = useSelector(selectStatistics);
  const loading = useSelector(selectAdminLoading);

  useEffect(() => {
    dispatch(fetchStatistics());
  }, [dispatch]);

  if (loading || !statistics) {
    return <LoadingSpinner />;
  }

  const stats = [
    {
      title: "Total Users",
      value: statistics.users.total,
      icon: FiUsers,
      color: "bg-blue-500",
      description: `${statistics.users.admin} admin, ${statistics.users.registered} registered`,
    },
    {
      title: "Total Posts",
      value: statistics.posts.total,
      icon: FiFileText,
      color: "bg-green-500",
      description: `${statistics.posts.approved} approved`,
    },
    {
      title: "Pending Posts",
      value: statistics.posts.pending,
      icon: FiClock,
      color: "bg-yellow-500",
      description: "Awaiting approval",
      onClick: () => navigate("/admin/pending-posts"),
    },
    {
      title: "Approved Today",
      value: statistics.posts.approved,
      icon: FiCheckCircle,
      color: "bg-teal-500",
      description: "Recent approvals",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600">Platform statistics and management</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              onClick={stat.onClick}
              className={`bg-white rounded-lg shadow p-6 ${
                stat.onClick ? "cursor-pointer hover:shadow-lg transition" : ""
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </h3>
              <p className="text-sm font-medium text-gray-700 mb-1">
                {stat.title}
              </p>
              <p className="text-xs text-gray-500">{stat.description}</p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate("/admin/pending-posts")}
              className="flex items-center justify-center space-x-2 px-6 py-4 bg-yellow-50 text-yellow-700 rounded-lg hover:bg-yellow-100 transition"
            >
              <FiClock className="w-5 h-5" />
              <span className="font-medium">View Pending Posts</span>
            </button>
            <button
              onClick={() => navigate("/admin/users")}
              className="flex items-center justify-center space-x-2 px-6 py-4 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition"
            >
              <FiUsers className="w-5 h-5" />
              <span className="font-medium">Manage Users</span>
            </button>
            <button
              onClick={() => navigate("/")}
              className="flex items-center justify-center space-x-2 px-6 py-4 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition"
            >
              <FiFileText className="w-5 h-5" />
              <span className="font-medium">View All Posts</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
