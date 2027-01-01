
export const notifications = [
  {
    id: 1,
    runId: "RUN-104",
    project: "Project Alpha",
    title: "Lab run failed",
    status: "failed",
    unread: true,
    time: "2 minutes ago",
    description:
      "The fictional sample processing run did not complete successfully. Review is required before the run can continue.",
    action: "Review run",
  },
  {
    id: 2,
    runId: "RUN-105",
    project: "Project Beta",
    title: "Processing in progress",
    status: "processing",
    unread: true,
    time: "12 minutes ago",
    description:
      "The fictional processing workflow is currently running. No action is required at this stage.",
    action: "View progress",
  },
  {
    id: 3,
    runId: "RUN-103",
    project: "Project Alpha",
    title: "Lab run completed",
    status: "completed",
    unread: false,
    time: "35 minutes ago",
    description:
      "The fictional processing workflow completed successfully.",
    action: "View results",
  },
  {
    id: 4,
    runId: "RUN-106",
    project: "Project Gamma",
    title: "Lab run failed",
    status: "failed",
    unread: true,
    time: "1 hour ago",
    description:
      "A fictional workflow encountered an error and needs review.",
    action: "Review run",
  },
  {
    id: 5,
    runId: "RUN-107",
    project: "Project Beta",
    title: "Processing in progress",
    status: "processing",
    unread: false,
    time: "2 hours ago",
    description:
      "The fictional workflow is continuing through its processing stages.",
    action: "View progress",
  },
  {
    id: 6,
    runId: "RUN-108",
    project: "Project Delta",
    title: "Lab run completed",
    status: "completed",
    unread: true,
    time: "3 hours ago",
    description:
      "The fictional workflow completed and is ready for review.",
    action: "View results",
  },
];
