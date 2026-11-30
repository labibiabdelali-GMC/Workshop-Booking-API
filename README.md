# Workshop Booking API

A simple API to browse workshops, book places, and manage workshops (staff).

## Setup
1. `npm install`
2.  set `MONGO_URI`, `JWT_SECRET` and `PORT` in your .env file.
1. `npm start`

## Roles
| role | Name | Can do |
|---|---|---|
| 1 | staff | create and update workshops |
| 2 | member (default) | book workshops |

Register always creates a member (2); a `role` sent in the request is ignored.

To create a staff account for testing:
1. Register the account with `POST /api/auth/register`.
2. In MongoDB Atlas or Compass, open the `users` collection and change its `role` to `1`.
3. Log in to get a token.

## Endpoints
| Method | Path | Access |
|---|---|---|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/workshops | Public |
| POST | /api/workshops | Staff |
| PATCH | /api/workshops/:id | Staff (creator only) |
| DELETE | /api/workshops/:id | Staff (creator only) |
| POST | /api/workshops/:id/bookings | Member |
| GET | /api/bookings/mine | Member |
| DELETE | /api/bookings/:id | Booking owner |

Send the token as: `Authorization: Bearer <token>`

## Postman tests

### 1. Register — `POST /api/auth/register` → 201, role 2
![Register](screenshots/register.png)

### 2. Login — `POST /api/auth/login` → 200, token
![Login](screenshots/login.png)

### 3. Create a workshop without a token — `POST /api/workshops` → 401
![Create workshop without token](screenshots/create-workshop-no-token.png)

### 4. Create a workshop as a member — `POST /api/workshops` → 403
![Create workshop as member](screenshots/create-workshop-member.png)

### 5. Create a workshop as staff — `POST /api/workshops` → 201
![Create workshop as staff](screenshots/create-workshop-staff.png)

### 6. Update a workshop as staff — `PATCH /api/workshops/:id` → 200
![Update workshop as staff](screenshots/update-workshop-staff.png)

### 7. Delete a workshop as staff — `DELETE /api/workshops/:id` → 200
![Delete workshop as staff](screenshots/delete-workshop-staff.png)

### 8. Book a workshop — `POST /api/workshops/:id/bookings` → 201
![Book workshop](screenshots/book-workshop.png)

### 9. My bookings — `GET /api/bookings/mine` → 200
![My bookings](screenshots/my-bookings.png)
