import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 30 },
  email: { type: String, trim: true, lowercase: true, maxlength: 150, default: '' },
  interest: { type: String, trim: true, maxlength: 100, default: '' },
  property: { type: String, trim: true, maxlength: 120, default: '' },
  message: { type: String, required: true, trim: true, minlength: 2, maxlength: 2000 },
  source: { type: String, enum: ['contact', 'property_detail'], default: 'contact' },
  status: { type: String, enum: ['new', 'contacted', 'closed'], default: 'new', index: true },
}, { timestamps: true, versionKey: false })

export default mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema)
