import mongoose from 'mongoose'

const adminUserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, trim: true, lowercase: true, maxlength: 254 },
  passwordHash: { type: String, required: true, select: false },
  role: { type: String, enum: ['admin'], default: 'admin', required: true },
  active: { type: Boolean, default: true, index: true },
  failedLoginAttempts: { type: Number, default: 0, select: false },
  lockUntil: { type: Date, default: null, select: false },
  lastLoginAt: { type: Date, default: null },
  passwordChangedAt: { type: Date, default: Date.now },
}, { timestamps: true, versionKey: false })

export default mongoose.models.AdminUser || mongoose.model('AdminUser', adminUserSchema)
