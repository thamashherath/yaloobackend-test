### 2. Merchant Service (Port 3002)

**Description:** Handles merchant onboarding, management, categorization, and offer management. Manages merchant profiles and their associated gift card offerings.

**Endpoints:**

| Type | Endpoint | Input | Output |
|------|----------|-------|--------|
| POST | `/merchants/create` | CreateMerchantDto + image & logo files | Created merchant object |
| GET | `/merchants/get-all` | page, limit, giftcards (query params) | Paginated merchant list |
| GET | `/merchants/grouped-by-category` | None | Merchants grouped by category |
| GET | `/merchants/:id` | id (path param) | Merchant details |
| PUT | `/merchants/update/:id` | id (path), UpdateMerchantDto + image & logo files | Updated merchant object |
| DELETE | `/merchants/delete/:id` | id (path param) | Merchant deletion confirmation |
| POST | `/categories/create` | CreateCategoryDto | Created category object |
| GET | `/categories/get-all` | None | List of all categories |
| POST | `/offers/create` | CreateOffersDto + image file | Created offer object |
| GET | `/offers/get-all` | None | List of all offers |
| GET | `/offers/get-merchents-list` | None | List of merchants with offers |
| GET | `/offers/:id` | id (path param) | Offer details |
| PUT | `/offers/update/:id` | id (path), UpdateOffersDto + image file | Updated offer object |
| DELETE | `/offers/delete/:id` | id (path param) | Offer deletion confirmation |