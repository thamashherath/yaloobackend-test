### 7. Admin Service (Port 3007)

**Description:** Provides administrative controls, admin user management, FAQ management, and system notices. Handles backend administrative operations.

**Endpoints:**

| Type | Endpoint | Input | Output |
|------|----------|-------|--------|
| POST | `/auth/login` | admin credentials | Authentication token |
| POST | `/auth/generate-otp` | admin contact info | OTP generation confirmation |
| POST | `/auth/verify-otp` | otp verification data | OTP verification result |
| POST | `/admin/register` | CreateAdminDto | Created admin user object |
| PUT | `/admin/update-user/:id` | id (path), UpdateAdminDto + profile_picture | Updated admin user |
| GET | `/admin/get-user/:id` | id (path param) | Admin user details |
| PATCH | `/admin/delete/:id` | id (path), reason (body) | Admin user deletion confirmation |
| GET | `/admin/get-all` | None | List of all admin users |
| POST | `/faqs/create` | CreateFaqDto | Created FAQ object |
| GET | `/faqs/get-all` | None | List of all FAQs |
| GET | `/faqs/:id` | id (path param) | Specific FAQ details |
| PUT | `/faqs/:id` | id (path), UpdateFaqDto | Updated FAQ object |
| DELETE | `/faqs/:id` | id (path param) | FAQ deletion confirmation |
| POST | `/notices/create` | CreateNoticeDto | Created notice object |
| GET | `/notices/get-all` | None | List of all notices |