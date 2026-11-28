// MongoDB Initialization Script
// Runs automatically when MongoDB container starts for the first time
// Creates collections, indexes, and seed data

// Switch to application database
db = db.getSiblingDB('astro_rudra_k');

// ============================================================
// USERS COLLECTION
// ============================================================
db.createCollection('users');

// Indexes
db.users.createIndex({ username: 1 }, { unique: true });
db.users.createIndex({ email: 1 }, { unique: true });
db.users.createIndex({ phoneNumber: 1 }, { unique: true, sparse: true });
db.users.createIndex({ role: 1 });
db.users.createIndex({ isActive: 1 });
db.users.createIndex({ createdAt: -1 });

// ============================================================
// ASTROLOGER PROFILES COLLECTION
// ============================================================
db.createCollection('astrologerprofiles');

// Indexes
db.astrologerprofiles.createIndex({ username: 1 }, { unique: true });
db.astrologerprofiles.createIndex({ slug: 1 }, { unique: true });
db.astrologerprofiles.createIndex({ email: 1 }, { unique: true });
db.astrologerprofiles.createIndex({ isVerified: 1, isActive: 1 });
db.astrologerprofiles.createIndex({ specializations: 1 });
db.astrologerprofiles.createIndex({ experience: -1 });
db.astrologerprofiles.createIndex({ createdAt: -1 });
db.astrologerprofiles.createIndex({ averageRating: -1 });
db.astrologerprofiles.createIndex({ totalReviews: -1 });
db.astrologerprofiles.createIndex({ popularityScore: -1 });

// ============================================================
// BOOKINGS COLLECTION
// ============================================================
db.createCollection('bookings');

// Indexes
db.bookings.createIndex({ bookingId: 1 }, { unique: true });
db.bookings.createIndex({ userId: 1, createdAt: -1 });
db.bookings.createIndex({ astrologerId: 1, bookingDate: 1, bookingTime: 1 });
db.bookings.createIndex({ status: 1 });
db.bookings.createIndex({ bookingDate: 1 });
db.bookings.createIndex({ createdAt: -1 });

// Partial unique indexes for concurrency protection
db.bookings.createIndex(
  { userId: 1, astrologerId: 1, bookingDate: 1 },
  { unique: true, partialFilterExpression: { status: { $nin: ['cancelled', 'expired'] } } }
);

db.bookings.createIndex(
  { astrologerId: 1, bookingDate: 1, bookingTime: 1 },
  { unique: true, partialFilterExpression: { status: { $nin: ['cancelled', 'expired'] } } }
);

// ============================================================
// PAYMENTS COLLECTION
// ============================================================
db.createCollection('payments');

// Indexes
db.payments.createIndex({ paymentId: 1 }, { unique: true });
db.payments.createIndex({ idempotencyKey: 1 }, { unique: true });
db.payments.createIndex({ bookingId: 1 });
db.payments.createIndex({ userId: 1, createdAt: -1 });
db.payments.createIndex({ razorpayOrderId: 1 }, { unique: true });
db.payments.createIndex({ status: 1 });
db.payments.createIndex({ createdAt: -1 });

// ============================================================
// REVIEWS COLLECTION
// ============================================================
db.createCollection('reviews');

// Indexes
db.reviews.createIndex({ astrologerId: 1, userId: 1 }, { unique: true });
db.reviews.createIndex({ astrologerId: 1, createdAt: -1 });
db.reviews.createIndex({ userId: 1 });
db.reviews.createIndex({ createdAt: -1 });

// ============================================================
// OTP COLLECTION
// ============================================================
db.createCollection('otps');

// Indexes
db.otps.createIndex({ email: 1, purpose: 1 }, { unique: true });
db.otps.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// ============================================================
// BLACKLISTED TOKENS COLLECTION
// ============================================================
db.createCollection('blacklistedtokens');

// Indexes
db.blacklistedtokens.createIndex({ tokenHash: 1 }, { unique: true });
db.blacklistedtokens.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// ============================================================
// ADMIN USER SEED (optional - only if no users exist)
// ============================================================
const userCount = db.users.countDocuments({});
if (userCount === 0) {
  print('No users found, creating default admin user...');

  const bcrypt = require('bcryptjs');
  const adminPassword = 'ChangeMe123!'; // Must be changed on first login
  const hashedPassword = bcrypt.hashSync(adminPassword, 12);

  db.users.insertOne({
    username: 'admin',
    email: 'admin@astro-rudra-k.example.com',
    password: hashedPassword,
    fullName: 'System Administrator',
    role: 'admin',
    isProfileComplete: true,
    isActive: true,
    isVerified: true,
    loginCount: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  print('Default admin user created. Password: ChangeMe123!');
  print('IMPORTANT: Change password immediately after first login!');
}

print('MongoDB initialization completed successfully!');