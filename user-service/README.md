### 1. User Service (Port 3001)

**Description:** Manages user registration, authentication, profile management, and user ratings. Handles mobile-based user operations and OTP verification.

**Endpoints:**

| Type | Endpoint | Input | Output |
|------|----------|-------|--------|
| POST | `/users/register-mobile` | CreateUserMobileDto (mobile_number, password, etc.) | User registration response |
| POST | `/users/login` | mobile_number, password | Authentication token and user data |
| POST | `/users/generate-otp` | mobile_number | OTP generation confirmation |
| POST | `/users/verify-otp` | mobile_number, otp_code | OTP verification result |
| PUT | `/users/update-user` | UpdateUserDto + profile_picture file | Updated user data |
| GET | `/users/get-user/:phoneNumber` | phoneNumber (path param) | User details |
| PATCH | `/users/delete/:mobile_number` | mobile_number (path), reason (body) | User deletion confirmation |
| POST | `/users/reset-password` | mobile_number, newPassword | Password reset confirmation |
| GET | `/users/get-all` | None | List of all users |
| PUT | `/users/update-password` | mobile_number, old_password, new_password | Password update confirmation |
| POST | `/ratings/create` | CreateRatingDto (user_mobile, rating, etc.) | Created rating object |
| GET | `/ratings/get-all` | None | List of all ratings |
| GET | `/ratings/:mobile` | mobile (path param) | User's rating data |