ALTER TABLE bookings
  ADD COLUMN payment_status ENUM('Pending', 'Paid', 'Refund Pending', 'Refunded') NOT NULL DEFAULT 'Pending' AFTER booking_status,
  ADD COLUMN payment_method VARCHAR(50) NULL AFTER payment_status,
  ADD COLUMN payment_reference VARCHAR(100) NULL AFTER payment_method,
  ADD COLUMN paid_at DATETIME NULL AFTER payment_reference,
  ADD COLUMN refund_status ENUM('N
  ot Requested', 'Requested', 'Approved', 'Rejected', 'Processed') NOT NULL DEFAULT 'Not Requested' AFTER paid_at,
  ADD COLUMN refund_reason TEXT NULL AFTER refund_status,
  ADD COLUMN refunded_at DATETIME NULL AFTER refund_reason;
