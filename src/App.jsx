
import { useMemo, useState } from "react";
import {
  Activity,
  Bell,
  CheckCircle2,
  CircleAlert,
  Clock3,
  Search,
  FlaskConical,
  ArrowRight,
  Check,
  X,
  SlidersHorizontal,
} from "lucide-react";

import { notifications as initialNotifications } from "./data/notifications";
import NotificationDetails from "./components/NotificationDetails";
import "./App.css";

const filters = ["All", "Failed", "Processing", "Completed", "Unread"];

function App() {
  const [items, setItems] = useState(initialNotifications);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedNotification, setSelectedNotification] = useState(null);

  const counts = {
    total: items.length,
    failed: items.filter((item) => item.status === "failed").length,
    processing: items.filter((item) => item.status === "processing").length,
    completed: items.filter((item) => item.status === "completed").length,
  };

  const filteredItems = useMemo(() => {
    const result = items.filter((item) => {
      const matchesFilter =
        activeFilter === "All" ||
        (activeFilter === "Unread" && item.unread) ||
        item.status === activeFilter.toLowerCase();

      const query = search.toLowerCase();

      const matchesSearch =
        item.title.toLowerCase().includes(query) ||
        item.project.toLowerCase().includes(query) ||
        item.runId.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });

    return sortOrder === "newest" ? result : [...result].reverse();
  }, [items, activeFilter, search, sortOrder]);

  function markAsRead(id) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, unread: false } : item
      )
    );
  }

  function markAsDone(id) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, done: true, unread: false } : item
      )
    );

    setSelectedNotification(null);
  }

  function markAllAsRead() {
    setItems((current) =>
      current.map((item) => ({ ...item, unread: false }))
    );
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">
            <FlaskConical size={22} />
          </div>
          <div>
            <h1>LabRun</h1>
            <span>Monitoring workspace</span>
          </div>
        </div>

        <div className="topbar-right">
          <span className="live-indicator">
            <span className="live-dot"></span>
            Demo system online
          </span>
          <div className="avatar">LR</div>
        </div>
      </header>

      <main className="main-content">
        <section className="welcome-section">
          <div>
            <p className="eyebrow">WORKSPACE OVERVIEW</p>
            <h2>Notification inbox</h2>
            <p className="welcome-description">
              Keep track of your lab workflow updates in one place.
            </p>
          </div>

          <div className="date-label">
            <Activity size={17} />
            <span>Activity overview</span>
          </div>
        </section>

        <section className="summary-grid">
          <SummaryCard
            label="Total notifications"
            value={counts.total}
            icon={<Bell size={20} />}
            color="blue"
          />
          <SummaryCard
            label="Failed runs"
            value={counts.failed}
            icon={<CircleAlert size={20} />}
            color="red"
          />
          <SummaryCard
            label="Processing"
            value={counts.processing}
            icon={<Clock3 size={20} />}
            color="amber"
          />
          <SummaryCard
            label="Completed"
            value={counts.completed}
            icon={<CheckCircle2 size={20} />}
            color="green"
          />
        </section>

        <section className="inbox-panel">
          <div className="inbox-heading">
            <div>
              <h3>Recent notifications</h3>
              <p>Review and manage your workflow updates.</p>
            </div>

            <button className="mark-all-button" onClick={markAllAsRead}>
              <Check size={16} />
              Mark all as read
            </button>
          </div>

          <div className="toolbar">
            <div className="filter-tabs">
              {filters.map((filter) => (
                <button
                  key={filter}
                  className={`filter-tab ${
                    activeFilter === filter ? "active" : ""
                  }`}
                  onClick={() => setActiveFilter(filter)}
                >
                  {filter}
                  {filter === "Unread" && (
                    <span className="unread-count">
                      {items.filter((item) => item.unread).length}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <div className="toolbar-controls">
              <div className="search-box">
                <Search size={17} />
                <input
                  type="text"
                  placeholder="Search notifications..."
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
                {search && (
                  <button
                    className="clear-search"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              <label className="sort-control">
                <SlidersHorizontal size={16} />
                <select
                  value={sortOrder}
                  onChange={(event) => setSortOrder(event.target.value)}
                  aria-label="Sort notifications"
                >
                  <option value="newest">Newest</option>
                  <option value="oldest">Oldest</option>
                </select>
              </label>
            </div>
          </div>

          <div className="notification-list">
            {filteredItems.length > 0 ? (
              filteredItems.map((item) => (
                <NotificationCard
                  key={item.id}
                  item={item}
                  onRead={markAsRead}
                  onSelect={setSelectedNotification}
                />
              ))
            ) : (
              <div className="empty-state">
                <Bell size={28} />
                <h4>No notifications found</h4>
                <p>Try another filter or search term.</p>
                <button
                  className="reset-button"
                  onClick={() => {
                    setActiveFilter("All");
                    setSearch("");
                  }}
                >
                  Reset filters
                </button>
              </div>
            )}
          </div>
        </section>

        <footer className="footer">
          <span>LabRun Inbox · Independent practice prototype</span>
          <span>All displayed data is fictional</span>
        </footer>
      </main>

      <NotificationDetails
        item={selectedNotification}
        onClose={() => setSelectedNotification(null)}
        onMarkRead={(id) => {
          markAsRead(id);
          setSelectedNotification((current) =>
            current ? { ...current, unread: false } : null
          );
        }}
        onMarkDone={markAsDone}
      />
    </div>
  );
}

function SummaryCard({ label, value, icon, color }) {
  return (
    <div className="summary-card">
      <div className={`summary-icon ${color}`}>{icon}</div>
      <div>
        <p>{label}</p>
        <h3>{value}</h3>
      </div>
    </div>
  );
}

function NotificationCard({ item, onRead, onSelect }) {
  return (
    <article
      className={`notification-card ${item.unread ? "unread" : ""}`}
      onClick={() => onSelect(item)}
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onSelect(item);
        }
      }}
    >
      <div className={`status-icon ${item.status}`}>
        {item.status === "failed" && <CircleAlert size={20} />}
        {item.status === "processing" && <Clock3 size={20} />}
        {item.status === "completed" && <CheckCircle2 size={20} />}
      </div>

      <div className="notification-info">
        <div className="notification-title-row">
          <h4>{item.title}</h4>
          {item.unread && <span className="unread-dot"></span>}
          <span className={`status-label ${item.status}`}>
            {item.status}
          </span>
          {item.done && <span className="done-label">Done</span>}
        </div>

        <p className="notification-description">{item.description}</p>

        <div className="notification-meta">
          <span>{item.project}</span>
          <span>·</span>
          <span>{item.runId}</span>
          <span>·</span>
          <span>{item.time}</span>
        </div>
      </div>

      <button
        className="read-button"
        onClick={(event) => {
          event.stopPropagation();
          onRead(item.id);
        }}
        disabled={!item.unread}
      >
        <Check size={15} />
        {item.unread ? "Mark read" : "Read"}
      </button>

      <ArrowRight className="card-arrow" size={18} />
    </article>
  );
}

export default App;
