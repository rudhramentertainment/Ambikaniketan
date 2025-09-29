// Donations.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  IndianRupee,
  Heart,
  TrendingUp,
  Calendar,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import api from "../api.js";
import toast from "react-hot-toast";

const PAGE_SIZE = 10;

const normalizeStatusLabel = (localStatus) => {
  if (!localStatus) return "Unknown";
  const s = String(localStatus).toLowerCase();
  if (s === "authorized" || s === "captured") return "Success";
  if (s === "pending") return "Pending";
  if (s === "failed") return "Failed";
  return localStatus.charAt(0).toUpperCase() + localStatus.slice(1);
};

const getStatusColor = (status) => {
  // Accepts normalized values like 'authorized' or 'captured' or 'pending'...
  const s = (status || "").toLowerCase();
  if (s === "authorized" || s === "captured" || s === "success") {
    return "bg-green-100 text-green-800";
  }
  if (s === "pending") return "bg-yellow-100 text-yellow-800";
  if (s === "failed") return "bg-red-100 text-red-800";
  return "bg-gray-100 text-gray-800";
};

const formatRupees = (paise) => {
  if (paise == null) return "₹0";
  const rupees = Number(paise) / 100;
  return "₹" + rupees.toLocaleString(undefined, { minimumFractionDigits: 0 });
};

const computeDateRange = (period) => {
  const now = new Date();
  switch (period) {
    case "today": {
      const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const end = new Date(start);
      end.setDate(start.getDate() + 1);
      return { start, end };
    }
    case "week": {
      const start = new Date(now);
      start.setDate(now.getDate() - now.getDay());
      start.setHours(0, 0, 0, 0);
      const end = new Date(start);
      end.setDate(start.getDate() + 7);
      return { start, end };
    }
    case "month": {
      const start = new Date(now.getFullYear(), now.getMonth(), 1);
      const end = new Date(now.getFullYear(), now.getMonth() + 1, 1);
      return { start, end };
    }
    case "year": {
      const start = new Date(now.getFullYear(), 0, 1);
      const end = new Date(now.getFullYear() + 1, 0, 1);
      return { start, end };
    }
    case "all":
    default:
      return { start: null, end: null };
  }
};

const Donations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(false);

  // filters
  const [filterPeriod, setFilterPeriod] = useState("all"); // all,today,week,month,year
  const [filterStatus, setFilterStatus] = useState("all"); // all, authorized, pending, failed
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  // UI modal
  const [selectedDonation, setSelectedDonation] = useState(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // fetch donations
  const fetchDonations = async () => {
    try {
      setLoading(true);
      const res = await api.get("/donate");
      const data = res.data?.data || res.data || [];
      setDonations(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("fetchDonations error", err);
      toast.error("Failed to fetch donations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDonations();
  }, []);

  // Derived: filter by time and status
  const { start: periodStart, end: periodEnd } = computeDateRange(filterPeriod);
const filteredDonations = useMemo(() => {
  let list = donations.slice();

  // ✅ Filter by status
  if (filterStatus && filterStatus !== "all") {
    list = list.filter((d) => (d.localStatus || "").toLowerCase() === filterStatus.toLowerCase());
  }

  // ✅ Filter by period
  if (periodStart && periodEnd) {
    list = list.filter((d) => {
      const created = new Date(d.createdAt || d.updatedAt || d._id?.getTimestamp?.());
      return created >= periodStart && created < periodEnd;
    });
  }

  // ✅ NEW: Filter by search term
  if (searchTerm.trim() !== "") {
    const term = searchTerm.toLowerCase();
    list = list.filter((d) =>
      (d.donorName && d.donorName.toLowerCase().includes(term)) ||
      (d.donorEmail && d.donorEmail.toLowerCase().includes(term)) ||
      (d.donorPhone && String(d.donorPhone).toLowerCase().includes(term)) ||
      (d.purpose && d.purpose.toLowerCase().includes(term))
    );
  }

  // sort newest first
  list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return list;
}, [donations, filterStatus, periodStart, periodEnd, searchTerm]); // ✅ include searchTerm dependency


  // pagination
  const totalRecords = filteredDonations.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / PAGE_SIZE));
  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages, page]);

  const pageItems = filteredDonations.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Stats (using authorized donations for totals)
  const stats = useMemo(() => {
    const now = new Date();
    const startMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const authorized = donations.filter((d) => {
      const s = (d.localStatus || "").toLowerCase();
      return s === "authorized" || s === "captured";
    });
    const totalAmountPaise = authorized.reduce((s, d) => s + Number(d.amount || 0), 0);
    const thisMonthAmountPaise = authorized
      .filter((d) => {
        const c = new Date(d.createdAt);
        return c >= startMonth && c <= now;
      })
      .reduce((s, d) => s + Number(d.amount || 0), 0);
    const uniqueDonors = new Set(authorized.map((d) => (d.donorEmail || d.donorPhone || d.donorName || "anon").toLowerCase())).size;
    const successfulCount = authorized.length;

    return {
      totalAmountPaise,
      thisMonthAmountPaise,
      uniqueDonors,
      successfulCount,
    };
  }, [donations]);

  // Download receipt (POST /donate/receipt/:token returns PDF blob)
  const downloadReceipt = async (donation) => {
    const token = donation?.receipt?.token;
    if (!token) {
      toast.error("No receipt available for this donation.");
      return;
    }
    try {
      toast.loading("Preparing receipt...");
      const res = await api.post(`/donate/receipt/${token}`, {}, { responseType: "blob" });
      const blob = new Blob([res.data], { type: "application/pdf" });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `receipt_${donation._id || donation.id || "donation"}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
      toast.dismiss();
      toast.success("Receipt downloaded");
    } catch (err) {
      console.error("downloadReceipt", err);
      toast.dismiss();
      toast.error("Failed to download receipt.");
    }
  };

  // Export filtered data to CSV
  const exportCSV = () => {
    if (!filteredDonations.length) {
      toast("No records to export", { icon: "⚠️" });
      return;
    }
    const headers = [
      "Donation ID",
      "Donor",
      "Email",
      "Phone",
      "Amount (₹)",
      "Purpose",
      "Status",
      "Created At",
      "Order ID",
      "Payment ID",
    ];
    const rows = filteredDonations.map((d) => [
      d._id || d.id || "",
      d.donorName || "Anonymous",
      d.donorEmail || "",
      d.donorPhone || "",
      ((Number(d.amount || 0) / 100) || 0).toFixed(2),
      d.purpose || "",
      d.localStatus || "",
      d.createdAt ? new Date(d.createdAt).toLocaleString() : "",
      d.razorpay?.orderId || "",
      d.razorpay?.paymentId || "",
    ]);
    const csvContent = [headers, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `donations_export_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export started");
  };

  const openDetails = (donation) => {
    setSelectedDonation(donation);
    setDetailsOpen(true);
  };

  return (
    <div className="space-y-6 px-3 sm:px-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Donations Management</h1>
          <p className="text-gray-600">Track and manage donations received</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={exportCSV}
            className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-50 transition-colors flex items-center"
          >
            <Download size={18} className="mr-2" />
            Export
          </button>
        </div>
      </div>
      
      {/* ✅ Search Bar */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex items-center space-x-2">
        <Search className="text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search by donor name, email, phone or purpose..."
          value={searchTerm}
          onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-red-400 focus:outline-none"
        />
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Total Donations (successful)</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{formatRupees(stats.totalAmountPaise)}</p>
          <div className="text-sm text-gray-500 mt-1">Sum of authorized donations</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">This Month</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{formatRupees(stats.thisMonthAmountPaise)}</p>
          <div className="text-sm text-gray-500 mt-1">Authorized donations this month</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Total Donors</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{stats.uniqueDonors}</p>
          <div className="text-sm text-gray-500 mt-1">Unique donors (by email/phone)</div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <p className="text-sm font-medium text-gray-600">Successful Donations</p>
          <p className="text-2xl font-bold text-gray-900 mt-2">{stats.successfulCount}</p>
          <div className="text-sm text-gray-500 mt-1">Authorized / captured donations</div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-3 flex-wrap">
          <label className="text-sm text-gray-600">Period</label>
          <select value={filterPeriod} onChange={(e) => { setFilterPeriod(e.target.value); setPage(1); }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <option value="all">All Time</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="year">This Year</option>
          </select>

          <label className="text-sm text-gray-600 ml-4">Status</label>
          <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setPage(1); }} className="border border-gray-300 rounded-lg px-3 py-2 text-sm">
            <option value="all">All</option>
            <option value="authorized">Authorized</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="text-sm text-gray-600">
          Total: <span className="font-semibold text-gray-900">{formatRupees(filteredDonations.reduce((s, d) => s + Number(d.amount || 0), 0))}</span>
          <span className="ml-4 text-gray-500">Showing {filteredDonations.length} record(s)</span>
        </div>
      </div>

      {/* Desktop / Tablet Table */}
      <div className="hidden md:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Donor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Purpose</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {loading ? (
                <tr><td colSpan={6} className="p-6 text-center">Loading...</td></tr>
              ) : pageItems.length ? (
                pageItems.map((donation) => {
                  const statusLabel = normalizeStatusLabel(donation.localStatus);
                  return (
                    <tr key={donation._id || donation.id}>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{donation.donorName || "Anonymous"}</div>
                        <div className="text-sm text-gray-500">{donation.donorEmail || donation.donorPhone || ""}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-semibold text-gray-900">{formatRupees(donation.amount)}</div>
                        <div className="text-xs text-gray-500">Currency: {donation.currency || "INR"}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{donation.purpose}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(donation.createdAt).toLocaleString()}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(donation.localStatus)}`}>
                          {statusLabel}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex items-center space-x-2">
                          <button onClick={() => openDetails(donation)} className="text-blue-600 hover:text-blue-800 p-1 rounded" aria-label="View details">
                            <Eye size={16} />
                          </button>
                          <button onClick={() => downloadReceipt(donation)} className="text-green-600 hover:text-green-800 p-1 rounded" aria-label="Download receipt">
                            <Download size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr><td colSpan={6} className="p-6 text-center text-gray-500">No donations found for this filter.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile: stacked cards */}
      <div className="md:hidden space-y-3">
        {loading ? (
          <div className="p-6 text-center bg-white rounded border">Loading...</div>
        ) : pageItems.length ? (
          pageItems.map((donation) => {
            const statusLabel = normalizeStatusLabel(donation.localStatus);
            return (
              <div key={donation._id || donation.id} className="bg-white rounded-lg shadow border p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{donation.donorName || "Anonymous"}</div>
                    <div className="text-xs text-gray-500">{donation.donorEmail || donation.donorPhone || ""}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-gray-900">{formatRupees(donation.amount)}</div>
                    <div className="text-xs text-gray-500">Currency: {donation.currency || "INR"}</div>
                  </div>
                </div>

                <div className="mt-3 text-sm text-gray-700">
                  <div className="mb-1"><strong>Purpose:</strong> {donation.purpose}</div>
                  <div className="mb-1"><strong>Date:</strong> {new Date(donation.createdAt).toLocaleString()}</div>
                  <div className="mb-1">
                    <strong>Status:</strong>{" "}
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getStatusColor(donation.localStatus)}`}>
                      {statusLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex items-center justify-end space-x-2">
                  <button onClick={() => openDetails(donation)} className="text-blue-600 hover:text-blue-800 p-2 rounded" aria-label="View details">
                    <Eye size={16} />
                  </button>
                  <button onClick={() => downloadReceipt(donation)} className="text-green-600 hover:text-green-800 p-2 rounded" aria-label="Download receipt">
                    <Download size={16} />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-6 text-center bg-white rounded border text-gray-500">No donations found for this filter.</div>
        )}
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Showing {totalRecords === 0 ? 0 : (page - 1) * PAGE_SIZE + 1} - {Math.min(page * PAGE_SIZE, totalRecords)} of {totalRecords}
        </div>
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            className={`px-3 py-1 rounded-md border ${page === 1 ? "text-gray-400 border-gray-200" : "text-gray-700 border-gray-300"}`}
          >
            <ChevronLeft size={16} />
          </button>

          {Array.from({ length: totalPages }).map((_, i) => {
            const pageNum = i + 1;
            if (totalPages > 7) {
              const start = Math.max(1, page - 2);
              const end = Math.min(totalPages, start + 4);
              if (pageNum < start || pageNum > end) {
                if (pageNum === 1 || pageNum === totalPages) {
                  // show first and last
                } else {
                  return null;
                }
              }
            }
            return (
              <button
                key={pageNum}
                onClick={() => setPage(pageNum)}
                className={`px-3 py-1 rounded-md border ${pageNum === page ? "bg-red-900 text-white border-red-900" : "text-gray-700 border-gray-300"}`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={page === totalPages}
            className={`px-3 py-1 rounded-md border ${page === totalPages ? "text-gray-400 border-gray-200" : "text-gray-700 border-gray-300"}`}
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* Details Modal */}
      {detailsOpen && selectedDonation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
          <div className="bg-white rounded-md w-full max-w-2xl p-6 overflow-auto max-h-[80vh]">
            <div className="flex justify-between items-start">
              <h2 className="text-xl font-semibold">Donation Details</h2>
              <div className="space-x-2">
                <button onClick={() => downloadReceipt(selectedDonation)} className="px-3 py-1 bg-green-600 text-white rounded">Download Receipt</button>
                <button onClick={() => { setDetailsOpen(false); setSelectedDonation(null); }} className="px-3 py-1 bg-red-600 text-white rounded">Close</button>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm">
              <div><strong>Donor:</strong> {selectedDonation.donorName || "Anonymous"}</div>
              <div><strong>Email:</strong> {selectedDonation.donorEmail || "-"}</div>
              <div><strong>Phone:</strong> {selectedDonation.donorPhone || "-"}</div>
              <div><strong>Amount:</strong> {formatRupees(selectedDonation.amount)}</div>
              <div><strong>Purpose:</strong> {selectedDonation.purpose}</div>
              <div><strong>Status:</strong> {normalizeStatusLabel(selectedDonation.localStatus)}</div>
              <div><strong>Order ID:</strong> {selectedDonation.razorpay?.orderId || "-"}</div>
              <div><strong>Payment ID:</strong> {selectedDonation.razorpay?.paymentId || "-"}</div>
              <div><strong>Signature:</strong> {selectedDonation.razorpay?.signature || "-"}</div>
              <div><strong>Created At:</strong> {new Date(selectedDonation.createdAt).toLocaleString()}</div>
              <div><strong>Receipt Token:</strong> {selectedDonation.receipt?.token || "-"}</div>
              <div><strong>Receipt Expires:</strong> {selectedDonation.receipt?.expiresAt ? new Date(selectedDonation.receipt.expiresAt).toLocaleString() : "-"}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Donations;
