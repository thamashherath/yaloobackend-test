
### 4. Transaction Service (Port 3004)

**Description:** Handles payment processing, transaction recording, and financial operations. Manages the monetary aspects of gift card purchases and redemptions.

**Endpoints:**

| Type | Endpoint | Input | Output |
|------|----------|-------|--------|
| POST | `/transactions/create` | CreateTransactionDto (amount, payment_method, etc.) | Created transaction object |
| GET | `/transactions/get-all` | None | List of all transactions |