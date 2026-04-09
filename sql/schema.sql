CREATE DATABASE IF NOT EXISTS make_my_trip_clone;
USE make_my_trip_clone;

CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('customer', 'admin') NOT NULL DEFAULT 'customer',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS travel_packages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  category ENUM('flight', 'hotel', 'rail', 'bus') NOT NULL,
  title VARCHAR(180) NOT NULL,
  source_city VARCHAR(120) NOT NULL,
  destination_city VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10, 2) NOT NULL,
  seats_available INT NOT NULL DEFAULT 10,
  image_url VARCHAR(255) NOT NULL,
  duration_label VARCHAR(60) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bookings (
  id INT PRIMARY KEY AUTO_INCREMENT,
  user_id INT NOT NULL,
  package_id INT NOT NULL,
  booking_type ENUM('flight', 'hotel', 'rail', 'bus') NOT NULL,
  travel_date DATE NOT NULL,
  travellers_count INT NOT NULL DEFAULT 1,
  room_count INT NOT NULL DEFAULT 0,
  special_request TEXT,
  total_amount DECIMAL(10, 2) NOT NULL,
  booking_status ENUM('Pending', 'Confirmed', 'Cancelled') NOT NULL DEFAULT 'Pending',
  payment_status ENUM('Pending', 'Paid', 'Refund Pending', 'Refunded') NOT NULL DEFAULT 'Pending',
  payment_method VARCHAR(50),
  payment_reference VARCHAR(100),
  paid_at DATETIME NULL,
  refund_status ENUM('Not Requested', 'Requested', 'Approved', 'Rejected', 'Processed') NOT NULL DEFAULT 'Not Requested',
  refund_reason TEXT,
  refunded_at DATETIME NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (package_id) REFERENCES travel_packages(id) ON DELETE CASCADE
);

INSERT INTO travel_packages
  (category, title, source_city, destination_city, description, price, seats_available, image_url, duration_label)
VALUES
  ('flight', 'Delhi to Mumbai Express Flight', 'Delhi', 'Mumbai', 'Fast city-to-city flight with complimentary snack and cabin baggage.', 5999.00, 40, 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80', '2h 10m'),
  ('flight', 'Bengaluru to Dubai Saver Flight', 'Bengaluru', 'Dubai', 'International economy fare for business and leisure travellers.', 18499.00, 28, 'https://images.unsplash.com/photo-1540339832862-474599807836?auto=format&fit=crop&w=900&q=80', '4h 20m'),
  ('hotel', 'Jaipur Heritage Palace Stay', 'Jaipur', 'Jaipur', 'Colorful heritage rooms with breakfast and evening folk music.', 7499.00, 12, 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80', '1 Night'),
  ('hotel', 'Goa Beach Resort Weekend', 'Goa', 'Goa', 'Classic sea-view resort with pool, breakfast, and airport transfer.', 9599.00, 15, 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=900&q=80', '2 Nights'),
  ('rail', 'Delhi to Varanasi Superfast Rail', 'Delhi', 'Varanasi', 'Comfortable rail journey with AC coach options and meal support.', 1899.00, 120, 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=900&q=80', '8h 15m'),
  ('rail', 'Chennai to Mysuru Scenic Rail', 'Chennai', 'Mysuru', 'Day train ride connecting south India cultural destinations.', 1499.00, 80, 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=900&q=80', '7h 00m'),
  ('bus', 'Pune to Shirdi Volvo Bus', 'Pune', 'Shirdi', 'Air-conditioned sleeper and semi-sleeper booking option.', 899.00, 36, 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=900&q=80', '5h 30m'),
  ('bus', 'Manali to Delhi Night Coach', 'Manali', 'Delhi', 'Overnight bus with water bottle, blanket, and charging points.', 1299.00, 32, 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=900&q=80', '11h 20m');
