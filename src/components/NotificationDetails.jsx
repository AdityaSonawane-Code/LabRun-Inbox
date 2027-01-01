
import {
  X,
  CheckCircle2,
  CircleAlert,
  Clock3,
  FlaskConical,
  Check,
} from "lucide-react";

function NotificationDetails({ item, onClose, onMarkRead, onMarkDone }) {
  if (!item) return null;

  const icons = {
    failed: <CircleAlert size={22} />,
    processing: <Clock3 size={22} />,
    completed: <CheckCircle2 size={22} />,
  };

  return (
    <div className="details-overlay" onClick={onClose}>
      <section
        className="details-panel"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="details-header">
          <div>
            <span className="details-eyebrow">NOTIFICATION DETAILS</span>
            <h2>{item.runId}</h2>
          </div>

          <button
            className="close-button"
            onClick={onClose}
            aria-label="Close details"
          >
            <X size={20} />
          </button>
        </div>

        <div className={`details-status ${item.status}`}>
          {icons[item.status]}
          <span>{item.status}</span>
        </div>

        <h3>{item.title}</h3>
        <p className="details-description">{item.description}</p>

        <div className="details-information">
          <div>
            <span>Project</span>
            <strong>{item.project}</strong>
          </div>
          <div>
            <span>Run ID</span>
            <strong>{item.runId}</strong>
          </div>
          <div>
            <span>Received</span>
            <strong>{item.time}</strong>
          </div>
          <div>
            <span>Read status</span>
            <strong>{item.unread ? "Unread" : "Read"}</strong>
          </div>
          <div>
            <span>Inbox status</span>
            <strong>{item.done ? "Done" : "Open"}</strong>
          </div>
        </div>

        <div className="details-note">
          <FlaskConical size={18} />
          <p>
            This is fictional demonstration data for the LabRun prototype.
            Marking an item done only updates its inbox status.
          </p>
        </div>

        <div className="details-actions">
          {item.unread && (
            <button
              className="details-secondary-button"
              onClick={() => onMarkRead(item.id)}
            >
              <Check size={15} />
              Mark as read
            </button>
          )}

          {!item.done && (
            <button
              className="details-primary-button"
              onClick={() => onMarkDone(item.id)}
            >
              <CheckCircle2 size={16} />
              Mark as done
            </button>
          )}

          <button className="details-secondary-button" onClick={onClose}>
            Close
          </button>
        </div>
      </section>
    </div>
  );
}

export default NotificationDetails;
