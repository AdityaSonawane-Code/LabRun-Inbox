

\# LabRun — Copy Risk List



\## Purpose



This document identifies product-design decisions that should not be copied directly from a general developer notification application into a laboratory workflow application.



\## 1. Avoid Exposing Sensitive Information



Notification previews should not reveal confidential sample details, client information or private operational records.



\## 2. Do Not Treat Every Notification Equally



A failed workflow may require more attention than a routine completion message.



A real system should use carefully designed priority rules.



\## 3. Avoid Ambiguous Status Labels



Status labels should be understandable to the people using the application.



\## 4. Do Not Hide Unresolved Problems



Marking a notification as read or done should not automatically mean that an underlying workflow problem has been resolved.



\## 5. Consider Auditability



A real laboratory application may need records of who acknowledged an update and when.



\## 6. Protect Access



Sensitive workflow information should be available only to appropriately authorized users.



\## 7. Avoid Unnecessary Notifications



Too many low-priority notifications can make important updates difficult to identify.



\## 8. Do Not Assume Developer Workflows Equal Laboratory Workflows



A developer collaboration application and a laboratory monitoring application have different users, responsibilities and operational requirements.



\## Conclusion



The general idea of organizing notifications is reusable, but information handling, access control, acknowledgment behavior and workflow requirements must be designed for the actual application context.



