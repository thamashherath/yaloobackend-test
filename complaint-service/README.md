### 5. Complaint Service (Port 3005)

**Description:** Manages user complaints, support tickets, and issue reporting. Handles customer support operations with file attachment support.

**Endpoints:**

| Type | Endpoint | Input | Output |
|------|----------|-------|--------|
| POST | `/reports/create` | CreateReportDto + screenshot file | Created complaint/report object |
| GET | `/reports/get-all` | None | List of all complaints/reports |