### 6. Notification Service (Port 3006)

**Description:** Handles push notifications, messaging, and communication with users. Manages notification delivery and read status tracking.

**Endpoints:**

| Type | Endpoint | Input | Output |
|------|----------|-------|--------|
| GET | `/notifications/get/:user_mobile` | user_mobile (path param) | User's notifications list |
| PUT | `/notifications/markAsRead/:id` | id (path param) | Read status confirmation |