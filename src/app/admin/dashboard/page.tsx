"use client";

import { useEffect, useState } from "react";

interface EnquiryRecord {
  referenceId: string;
  submittedAt: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  propertyType: string;
  serviceId: string;
  propertyLocation: string;
  message: string;
  consent: {
    granted: boolean;
    agreedAt: string;
    notice: string;
  };
  source: {
    page: string;
    userAgent: string;
  };
}

interface DashboardData {
  enquiries: EnquiryRecord[];
  loading: boolean;
  error: string | null;
  storeConfigured: boolean;
}

function formatRelative(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diffMs = now.getTime() - date.getTime();
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffDays > 0) {
    return `${diffDays}d ago`;
  }
  if (diffHours > 0) {
    return `${diffHours}h ago`;
  }
  if (diffMinutes > 0) {
    return `${diffMinutes}min ago`;
  }
  return "just now";
}

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardData>({
    enquiries: [],
    loading: true,
    error: null,
    storeConfigured: false,
  });

  useEffect(() => {
    // eslint-disable-next-line react-hooks/exhaustive-deps
    async function fetchEnquiries() {
      try {
        const response = await fetch("/api/admin/enquiries", {
          cache: "no-store",
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          setData({
            ...data,
            loading: false,
            error: errData.message || "Failed to load enquiries",
            storeConfigured: false,
          });
          return;
        }

        const result = await response.json();
        setData({
          enquiries: result.enquiries || [],
          loading: false,
          error: null,
          storeConfigured: result.storeConfigured ?? false,
        });
      } catch (err) {
        console.error("[admin/dashboard] fetch error:", err);
        setData({
          ...data,
          loading: false,
          error: "Failed to load enquiries. Please try again.",
          storeConfigured: false,
        });
      }
    }

    fetchEnquiries();
  }, []);

  const enquiries = data.enquiries.map((enquiry) => ({
    ...enquiry,
    submittedAtDisplay: formatRelative(enquiry.submittedAt),
  }));

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#142B45] flex items-center justify-center">
                <span className="text-xs font-bold text-white">A</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-[#142B45]">Admin Dashboard</h1>
                <p className="text-sm text-gray-500">ThermoScan Enquiry Management</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className={`
                inline-flex items-center px-2 py-1 rounded-xs text-xs font-medium
                ${data.storeConfigured ? "bg-[#142B45] text-white" : "bg-red-100 text-red-800"}
              `}>
                {data.storeConfigured ? "Live" : "Not configured"}
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto p-4 sm:p-6 lg:p-8">
        {/* Loading state */}
        {data.loading && (
          <div className="col-span-full py-8">
            <div className="flex justify-center">
              <span className="animate-spin rounded-full h-8 w-8 border-b-2 border-current"></span>
            </div>
            <p className="text-center text-gray-500 mt-4">Loading enquiries...</p>
          </div>
        )}

        {/* No enquiries state */}
        {!data.loading && data.enquiries.length === 0 && !data.error && data.storeConfigured && (
          <div className="col-span-full py-12 text-center">
            <div className="inline-block w-12 h-12 mb-4 rounded-lg flex items-center justify-center bg-gray-200">
              <span className="text-gray-400 text-xl">📋</span>
            </div>
            <h2 className="text-xl font-medium text-gray-500 mt-4">No enquiries found</h2>
            <p className="text-gray-400 mt-2">Submit an enquiry via the contact form to see it here.</p>
            <p className="text-gray-500 text-sm mt-3">
              <button
                onClick={() => (window.location.hash = "/#contact")}
                className="underline hover:text-[#F47B35] cursor-pointer"
              >
                Submit a test enquiry
              </button>
              to see it appear here.
            </p>
          </div>
        )}

        {/* Error state */}
        {!data.loading && data.error && data.enquiries.length === 0 && data.storeConfigured && (
          <div className="col-span-full py-8 bg-red-50 rounded-lg border border-red-200">
            <div className="max-w-md mx-auto text-center">
              <div className="inline-block w-6 h-6 mb-4 rounded-lg bg-red-100 flex items-center justify-center">
                <span className="text-red-600 text-sm">✕</span>
              </div>
              <h2 className="text-lg font-medium text-red-800 mb-2">Error loading enquiries</h2>
              <p className="text-gray-600">{data.error}</p>
            </div>
          </div>
        )}

        {/* Enquiries table */}
        {!data.loading && (data.enquiries.length > 0 || !data.storeConfigured) && (
          <div className="overflow-x-auto rounded-lg bg-white shadow-sm border border-gray-200">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="font-medium text-left text-gray-700 px-6 py-3 text-xs uppercase tracking-wider">
                    Reference
                  </th>
                  <th className="font-medium text-left text-gray-700 px-6 py-3 text-xs uppercase tracking-wider">
                    Name
                  </th>
                  <th className="font-medium text-left text-gray-700 px-6 py-3 text-xs uppercase tracking-wider">
                    Email
                  </th>
                  <th className="font-medium text-left text-gray-700 px-6 py-3 text-xs uppercase tracking-wider">
                    Phone
                  </th>
                  <th className="font-medium text-left text-gray-700 px-6 py-3 text-xs uppercase tracking-wider">
                    Property
                  </th>
                  <th className="font-medium text-left text-gray-700 px-6 py-3 text-xs uppercase tracking-wider">
                    Date
                  </th>
                  <th className="font-medium text-left text-gray-700 px-6 py-3 text-xs uppercase tracking-wider">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {enquiries.map((enquiry) => (
                  <tr
                    key={enquiry.referenceId}
                    className="border-b border-gray-100 hover:bg-gray-50"
                  >
                    <td className="font-medium px-6 py-4 whitespace-nowrap">
                      <a
                        href={`/enquiry/${enquiry.referenceId}`}
                        className="underline underline-offset-2 hover:text-[#F47B35] text-sm"
                      >
                        {enquiry.referenceId}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{enquiry.fullName}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{enquiry.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <a
                        href={`tel:${enquiry.phoneNumber.replace(/\D/g, "")}`}
                        className="underline underline-offset-2 hover:text-[#F47B35] text-sm"
                      >
                        {enquiry.phoneNumber}
                      </a>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">{enquiry.propertyType}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{enquiry.submittedAtDisplay}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center px-2 py-1 rounded-xs text-xs font-medium bg-gray-100 text-gray-600">
                        View
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* No store configured message */}
        {!data.storeConfigured && !data.loading && (
          <div className="col-span-full py-8 bg-yellow-50 rounded-lg border border-yellow-200">
            <div className="max-w-md mx-auto text-center">
              <div className="inline-block w-6 h-6 mb-4 rounded-lg bg-yellow-100 flex items-center justify-center">
                <span className="text-yellow-600 text-sm">⚠</span>
              </div>
              <h2 className="text-lg font-medium text-yellow-800 mb-2">Enquiry store not configured</h2>
              <p className="text-gray-600 mb-4">
                Set `ENQUIRY_STORE_DIR` in your `.env.local` to enable the admin dashboard.
              </p>
              <p className="text-sm text-gray-500">
                <button
                  onClick={() => (window.location.hash = "/#contact")}
                  className="underline hover:text-[#F47B35] cursor-pointer"
                >
                  Submit an enquiry
                </button>
                will create data in the JSONL store.
              </p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}