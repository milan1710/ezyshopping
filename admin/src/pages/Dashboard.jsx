import React, { useEffect, useState, useCallback } from "react";
import axios from "axios";
import "./Dashboard.css";

/**
 * Dashboard.jsx
 *
 * - Date presets: Today (default), Yesterday, This Month, Last Month, Custom (From/To)
 * - Staff select box (default "All"), staff fetched from /api/staff (normalized)
 * - Four big cards: Total Order, Confirm Order, Order Place, Cancel Order
 * - Four small cards below: Call not Pickup, Call After Some Time, Pending, Payment Pending
 * - All values default to 0; will be replaced with server response if available
 * - Includes fallback mock data so component works without backend
 */

/* ----- Helpers to format dates (yyyy-mm-dd) ----- */
const fmt = (d = new Date()) => {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
};
const startOfMonth = (d = new Date()) => {
  const s = new Date(d.getFullYear(), d.getMonth(), 1);
  return fmt(s);
};
const endOfMonth = (d = new Date()) => {
  const e = new Date(d.getFullYear(), d.getMonth() + 1, 0);
  return fmt(e);
};

/* ----- Optional mock data (used if API fails) ----- */
const MOCK_STAFF = [
  { id: "s1", name: "Rahul" },
  { id: "s2", name: "Priya" },
  { id: "s3", name: "Amit" },
];

const MOCK_STATS = {
  totalOrder: 12,
  confirmOrder: 7,
  orderPlace: 9,
  cancelOrder: 1,
  callNotPickup: 2,
  callAfterSomeTime: 1,
  pending: 3,
  paymentPending: 2,
};

function Dashboard() {
  // filters
  const [preset, setPreset] = useState("today");
  const [fromDate, setFromDate] = useState(fmt());
  const [toDate, setToDate] = useState(fmt());
  const [staffList, setStaffList] = useState([]); // ensure array
  const [selectedStaff, setSelectedStaff] = useState("all");

  // data
  const [stats, setStats] = useState({
    totalOrder: 0,
    confirmOrder: 0,
    orderPlace: 0,
    cancelOrder: 0,
    callNotPickup: 0,
    callAfterSomeTime: 0,
    pending: 0,
    paymentPending: 0,
  });

  const [loading, setLoading] = useState(false);

  /* ----- Apply presets ----- */
  const applyPreset = useCallback((p) => {
    const now = new Date();
    if (p === "today") {
      setFromDate(fmt(now));
      setToDate(fmt(now));
    } else if (p === "yesterday") {
      const y = new Date(now);
      y.setDate(now.getDate() - 1);
      setFromDate(fmt(y));
      setToDate(fmt(y));
    } else if (p === "this_month") {
      setFromDate(startOfMonth(now));
      setToDate(endOfMonth(now));
    } else if (p === "last_month") {
      const last = new Date(now.getFullYear(), now.getMonth() - 1, 1);
      setFromDate(startOfMonth(last));
      setToDate(endOfMonth(last));
    } else if (p === "custom") {
      // keep current values
    }
    setPreset(p);
  }, []);

  /* ----- Fetch staff list ----- */
  useEffect(() => {
    let cancelled = false;
    const fetchStaff = async () => {
      try {
        const res = await axios.get("/api/staff");
        // normalize several possible shapes
        const data =
          Array.isArray(res.data) ? res.data : Array.isArray(res.data?.data) ? res.data.data : [];
        if (!cancelled) {
          setStaffList(data);
        }
      } catch (err) {
        console.warn("Failed to fetch staff -> using mock", err);
        if (!cancelled) setStaffList(MOCK_STAFF);
      }
    };
    fetchStaff();
    return () => {
      cancelled = true;
    };
  }, []);

  /* ----- Fetch stats whenever filters change ----- */
  useEffect(() => {
    let cancelled = false;
    const fetchStats = async () => {
      // validate dates
      if (new Date(fromDate) > new Date(toDate)) {
        console.warn("From date is after To date. Skipping fetch.");
        return;
      }

      setLoading(true);
      try {
        const res = await axios.get("/api/dashboard", {
          params: { from: fromDate, to: toDate, staff: selectedStaff },
        });

        const payload = res.data && typeof res.data === "object" ? res.data : {};
        if (!cancelled) {
          setStats((prev) => ({ ...prev, ...(payload || {}) }));
        }
      } catch (err) {
        console.warn("Failed to fetch dashboard stats -> using mock", err);
        if (!cancelled) setStats(MOCK_STATS);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    fetchStats();
    return () => {
      cancelled = true;
    };
  }, [fromDate, toDate, selectedStaff]);

  /* ----- init ----- */
  useEffect(() => {
    applyPreset("today");
  }, [applyPreset]);

  return (
    <div className="dashboard-page">
      <section className="filters">
        <div className="filter-row">
          <div className="preset-buttons">
            <button
              className={preset === "today" ? "active" : ""}
              onClick={() => applyPreset("today")}
            >
              Today
            </button>
            <button
              className={preset === "yesterday" ? "active" : ""}
              onClick={() => applyPreset("yesterday")}
            >
              Yesterday
            </button>
            <button
              className={preset === "this_month" ? "active" : ""}
              onClick={() => applyPreset("this_month")}
            >
              This Month
            </button>
            <button
              className={preset === "last_month" ? "active" : ""}
              onClick={() => applyPreset("last_month")}
            >
              Last Month
            </button>
            <button
              className={preset === "custom" ? "active" : ""}
              onClick={() => applyPreset("custom")}
            >
              Custom
            </button>
          </div>

          <div className="date-inputs">
            <label>
              From
              <input
                type="date"
                value={fromDate}
                onChange={(e) => {
                  setFromDate(e.target.value);
                  setPreset("custom");
                }}
              />
            </label>

            <label>
              To
              <input
                type="date"
                value={toDate}
                onChange={(e) => {
                  setToDate(e.target.value);
                  setPreset("custom");
                }}
              />
            </label>
          </div>

          <div className="staff-select">
            <label>
              Staff
              <select
                value={selectedStaff}
                onChange={(e) => setSelectedStaff(e.target.value)}
              >
                <option value="all">All</option>

                {/* safe map: ensure staffList is array */}
                {(Array.isArray(staffList) ? staffList : []).map((s) => {
                  const key = s.id ?? s._id ?? s.name;
                  const value = s.id ?? s._id ?? s.name;
                  return (
                    <option key={key} value={value}>
                      {s.name}
                    </option>
                  );
                })}
              </select>
            </label>
          </div>
        </div>

        <div className="filter-row small">
          <div className="applied-info">
            <span>
              Showing: <strong>{fromDate}</strong> — <strong>{toDate}</strong>
            </span>
            <span>
              Staff: <strong>{selectedStaff === "all" ? "All" : selectedStaff}</strong>
            </span>
            {loading && <span className="loading">Loading...</span>}
          </div>
        </div>
      </section>

      <section className="cards">
        <div className="big-cards">
          <div className="card primary">
            <h4>Total Order</h4>
            <p className="value">{stats.totalOrder ?? 0}</p>
          </div>
          <div className="card confirm">
            <h4>Confirm Order</h4>
            <p className="value">{stats.confirmOrder ?? 0}</p>
          </div>
          <div className="card placed">
            <h4>Order Place</h4>
            <p className="value">{stats.orderPlace ?? 0}</p>
          </div>
          <div className="card cancel">
            <h4>Cancel Order</h4>
            <p className="value">{stats.cancelOrder ?? 0}</p>
          </div>
        </div>

        <div className="small-cards">
          <div className="small-card">
            <div className="label">Call not Pickup</div>
            <div className="sval">{stats.callNotPickup ?? 0}</div>
          </div>

          <div className="small-card">
            <div className="label">Call After Some Time</div>
            <div className="sval">{stats.callAfterSomeTime ?? 0}</div>
          </div>

          <div className="small-card">
            <div className="label">Pending</div>
            <div className="sval">{stats.pending ?? 0}</div>
          </div>

          <div className="small-card">
            <div className="label">Payment Pending</div>
            <div className="sval">{stats.paymentPending ?? 0}</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Dashboard;
