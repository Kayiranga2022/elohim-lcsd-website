"use client";

import { useState, useEffect } from "react";
import { Mail, Phone, Calendar, User, Clock, Award } from "lucide-react";

interface Volunteer {
  id: number;
  name: string;
  email: string;
  phone: string;
  skills: string;
  availability: string;
  experience: string;
  motivation: string;
  status: "pending" | "approved" | "rejected";
  created_at: string;
}

// This is the main Client Component. It handles all the interactive UI and state.
function VolunteerManager() {
  const [volunteers, setVolunteers] = useState<Volunteer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedVolunteer, setSelectedVolunteer] = useState<Volunteer | null>(null);
  const [activeTab, setActiveTab] = useState("all");

  useEffect(() => {
    // This effect runs once when the component mounts to fetch the data.
    const fetchVolunteers = () => {
      setLoading(true);
      fetch("http://localhost:8080/elohim-lcsd-website/api/volunteers", { cache: "no-store" })
        .then((response) => {
          if (!response.ok) {
            throw new Error(`Failed to fetch volunteers: ${response.statusText}`);
          }
          return response.json();
        })
        .then((data) => {
          setVolunteers(data.records || []);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error fetching volunteers:", err);
          setError("Failed to load volunteer data.");
          setLoading(false);
        });
    };
    fetchVolunteers();
  }, []);

  const updateVolunteerStatus = (id: number, status: string) => {
    fetch("http://localhost:8080/elohim-lcsd-website/api/volunteers", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        setVolunteers((prevVolunteers) =>
          prevVolunteers.map((v) => (v.id === id ? { ...v, status: status as Volunteer["status"] } : v))
        );
      })
      .catch((error) => {
        console.error("Error updating volunteer status:", error);
      });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const filteredVolunteers = (status: string) => {
    if (status === "all") return volunteers;
    return volunteers.filter((volunteer) => volunteer.status === status);
  };

  const tabs = [
    { value: "all", label: "All Applications" },
    { value: "pending", label: "Pending" },
    { value: "approved", label: "Approved" },
    { value: "rejected", label: "Rejected" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen text-gray-600">
        Loading...
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-600">
        Error: {error}
      </div>
    );
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Volunteer Applications</h2>
        <div className="flex gap-2">
          <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-0.5 text-sm font-medium text-yellow-800">
            {volunteers.filter((v) => v.status === "pending").length} Pending
          </span>
          <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-0.5 text-sm font-medium text-gray-800">
            {volunteers.length} Total
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Left pane for tabs */}
        <div className="w-full md:w-1/4">
          <div className="flex flex-col p-2 bg-white rounded-xl shadow-md space-y-1">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                className={`py-2 px-4 text-left rounded-lg text-sm font-medium transition-colors ${
                  activeTab === tab.value
                    ? "bg-gray-200 text-gray-900"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {tab.label} ({filteredVolunteers(tab.value).length})
              </button>
            ))}
          </div>
        </div>

        {/* Right pane for cards */}
        <div className="w-full md:w-3/4 space-y-4">
          {filteredVolunteers(activeTab).map((volunteer) => (
            <div
              key={volunteer.id}
              className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow"
              onClick={() => setSelectedVolunteer(volunteer)}
            >
              <div className="flex justify-between items-start mb-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-semibold flex items-center gap-2">
                    <User className="h-5 w-5 text-gray-500" />
                    {volunteer.name}
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${getStatusColor(
                        volunteer.status
                      )}`}
                    >
                      {volunteer.status}
                    </span>
                  </h3>
                  <p className="text-sm text-gray-500 flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1">
                      <Mail className="h-4 w-4" />
                      {volunteer.email}
                    </span>
                    {volunteer.phone && (
                      <span className="flex items-center gap-1">
                        <Phone className="h-4 w-4" />
                        {volunteer.phone}
                      </span>
                    )}
                    <span className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(volunteer.created_at).toLocaleDateString()}
                    </span>
                  </p>
                </div>
                <button
                  className="py-1.5 px-3 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition-colors"
                  onClick={(e) => {
                    e.stopPropagation();
                    const newStatus = volunteer.status === "pending" ? "approved" : "pending";
                    updateVolunteerStatus(volunteer.id, newStatus);
                  }}
                >
                  {volunteer.status === "pending" ? "Approve" : "Mark Pending"}
                </button>
              </div>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Skills:</span>
                    <span className="text-gray-600">{volunteer.skills || "Not specified"}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-gray-500" />
                    <span className="font-medium">Availability:</span>
                    <span className="text-gray-600">{volunteer.availability || "Not specified"}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedVolunteer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-bold">{selectedVolunteer.name}</h3>
                  <p className="text-gray-500 text-sm mt-1">
                    {selectedVolunteer.email} • Applied on {new Date(selectedVolunteer.created_at).toLocaleDateString()}
                  </p>
                </div>
                <button
                  className="p-2 bg-gray-200 rounded-full hover:bg-gray-300 transition-colors"
                  onClick={() => setSelectedVolunteer(null)}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>
              <div className="space-y-6 text-gray-800">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Contact Information</h4>
                    <p><strong>Email:</strong> {selectedVolunteer.email}</p>
                    <p><strong>Phone:</strong> {selectedVolunteer.phone || "Not provided"}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">Availability</h4>
                    <p>{selectedVolunteer.availability || "Not specified"}</p>
                  </div>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Skills</h4>
                  <p>{selectedVolunteer.skills || "Not specified"}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Experience</h4>
                  <p className="whitespace-pre-wrap">{selectedVolunteer.experience || "Not provided"}</p>
                </div>
                <div>
                  <h4 className="font-semibold text-lg mb-2">Motivation</h4>
                  <p className="whitespace-pre-wrap">{selectedVolunteer.motivation || "Not provided"}</p>
                </div>
                <div className="flex flex-col sm:flex-row gap-2 pt-4 border-t border-gray-200">
                  <button
                    onClick={() => {
                      updateVolunteerStatus(selectedVolunteer.id, "approved");
                      setSelectedVolunteer(null);
                    }}
                    className="py-2 px-4 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition-colors"
                  >
                    Approve Application
                  </button>
                  <button
                    onClick={() => {
                      updateVolunteerStatus(selectedVolunteer.id, "rejected");
                      setSelectedVolunteer(null);
                    }}
                    className="py-2 px-4 bg-red-600 text-white rounded-lg shadow hover:bg-red-700 transition-colors"
                  >
                    Reject Application
                  </button>
                  <a
                    href={`mailto:${selectedVolunteer.email}?subject=Volunteer Application Update`}
                    className="py-2 px-4 border border-gray-300 text-gray-800 rounded-lg text-center hover:bg-gray-100 transition-colors"
                  >
                    Send Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Export the main component
export default VolunteerManager;
