import mongoose from 'mongoose'

const propertySchema = new mongoose.Schema({
  propertyId: { type: String, required: true, unique: true, index: true },
  slug: { type: String, required: true, unique: true, index: true, trim: true },
  title: { type: String, required: true, trim: true, maxlength: 160 },
  description: { type: String, required: true, maxlength: 5000 },
  price: { type: Number, required: true, min: 0 },
  currency: { type: String, default: 'INR', enum: ['INR'] },
  listingType: { type: String, required: true, enum: ['sale', 'rent'], index: true },
  propertyType: { type: String, required: true, enum: ['apartment', 'villa', 'plot', 'commercial'], index: true },
  location: { type: String, required: true, trim: true, index: true },
  city: { type: String, required: true, trim: true, index: true },
  bedrooms: { type: Number, default: 0, min: 0 },
  bathrooms: { type: Number, default: 0, min: 0 },
  area: {
    value: { type: Number, required: true, min: 0 },
    unit: { type: String, required: true, trim: true, maxlength: 20 },
  },
  images: { type: [String], default: [] },
  amenities: { type: [String], default: [] },
  status: { type: String, enum: ['available', 'sold', 'rented'], default: 'available', index: true },
  featured: { type: Boolean, default: false, index: true },
  agent: {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 30 },
  },
  createdAt: { type: Date, default: Date.now, index: true },
}, { timestamps: true, versionKey: false })

export default mongoose.models.Property || mongoose.model('Property', propertySchema)
