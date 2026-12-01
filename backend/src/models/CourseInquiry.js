import mongoose from 'mongoose';

const courseInquirySchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true, maxlength: 100 },
    phone: { type: String, required: true, trim: true, maxlength: 40 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    course: {
      type: String,
      required: true,
      enum: ['digital-marketing', 'wordpress', 'graphics-designing', 'shopify', 'google-ads', 'social-media-marketing', 'website-development']
    },
    batch: {
      type: String,
      enum: ['morning', 'afternoon', 'evening', 'weekend', ''],
      default: ''
    },
    message: { type: String, trim: true, maxlength: 5000, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'enrolled', 'closed'], default: 'new' }
  },
  { timestamps: true }
);

export default mongoose.model('CourseInquiry', courseInquirySchema);

