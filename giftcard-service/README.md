

### 3. Gift Card Service (Port 3010)

**Description:** Manages gift card creation, cart operations, redemption, and category management. Handles gift card lifecycle from creation to usage.

**Endpoints:**

| Type | Endpoint | Input | Output |
|------|----------|-------|--------|
| POST | `/giftcards/create` | sender_mobile, field, value | Created gift card object |
| GET | `/giftcards/get-all` | None | List of all gift cards |
| PATCH | `/giftcards/:id/update` | id (path), field, value | Updated gift card object |
| PATCH | `/giftcards/:id/add-to-cart` | id (path), amount, category_design_id, message | Cart addition confirmation |
| GET | `/giftcards/get-cart/:sender_mobile` | sender_mobile (path param) | User's cart gift cards |
| GET | `/giftcards/get/:sender_mobile` | sender_mobile (path param) | User's sent gift cards |
| GET | `/giftcards/get-received/:receiver_mobile` | receiver_mobile (path param) | User's received gift cards |
| GET | `/giftcards/get-one/:id` | id (path param) | Specific gift card details |
| POST | `/giftcard-categories/create` | CreateCategoryDto + icon & designs files | Created category with designs |
| GET | `/giftcard-categories/get` | merchant_id (query param) | Gift card categories list |
| PUT | `/giftcard-categories/update/:id` | id (path), UpdateCategoryDto + files | Updated category object |
| DELETE | `/giftcard-categories/delete/:id` | id (path param) | Category deletion confirmation |
| PATCH | `/giftcard-categories/activate/:id` | id (path param) | Category activation confirmation |
