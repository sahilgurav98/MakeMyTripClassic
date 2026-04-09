# Make My Trip Classic

A simple full-stack travel booking website inspired by classic MakeMyTrip-style portals, built with Node.js, Express.js, EJS, Bootstrap 5, and MySQL.

## Features

- User signup and login
- Admin signup and login
- Separate customer and admin dashboards
- Flight, hotel, railway, and bus booking flows
- Admin package management
- Admin booking status updates
- Colorful old-style UI using Bootstrap and custom CSS

## Folder Structure

```text
make-my-trip-classic/
|-- app.js
|-- package.json
|-- .env.example
|-- config/
|   `-- db.js
|-- middleware/
|   `-- auth.js
|-- models/
|   |-- bookingModel.js
|   |-- packageModel.js
|   `-- userModel.js
|-- public/
|   `-- css/
|       `-- style.css
|-- routes/
|   |-- admin.js
|   |-- auth.js
|   |-- bookings.js
|   |-- dashboard.js
|   `-- main.js
|-- sql/
|   `-- schema.sql
|-- views/
|   |-- partials/
|   |   |-- flash.ejs
|   |   |-- footer.ejs
|   |   |-- head.ejs
|   |   `-- navbar.ejs
|   |-- auth/
|   |   |-- login.ejs
|   |   `-- signup.ejs
|   |-- bookings/
|   |   `-- new.ejs
|   |-- dashboard/
|   |   |-- admin.ejs
|   |   `-- customer.ejs
|   |-- services/
|   |   `-- list.ejs
|   |-- 404.ejs
|   |-- about.ejs
|   `-- index.ejs
```

## Setup

1. Install dependencies with `npm install`.
2. Copy `.env.example` to `.env`.
3. Update `.env` with your MySQL configuration.
4. Run the SQL in [sql/schema.sql](./sql/schema.sql).
5. Start the project with `npm run dev`.
6. Open `http://localhost:3000`.

## Admin Signup

Visit `/auth/admin-signup` and enter the admin code from your `.env` file.

## Notes

- Customers can browse services and complete bookings.
- Admins can add and delete travel packages, view users, and update booking status.
- Sample travel packages are included in the SQL seed.
- Fake payment and refund flows are included for demo purposes.
- If you already created the database earlier, run `sql/payment_refund_upgrade.sql` before starting the updated app.
