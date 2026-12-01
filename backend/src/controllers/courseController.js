import CourseInquiry from '../models/CourseInquiry.js';
import { sendFormNotification } from '../utils/emailNotifications.js';
const courseValuesByLabel = {
  'digital marketing': 'digital-marketing',
  'wordpress': 'wordpress',
  'wordpress website development': 'wordpress',
  'graphics designing': 'graphics-designing',
  'shopify': 'shopify',
  'shopify store development': 'shopify',
  'google ads': 'google-ads',
  'social media marketing': 'social-media-marketing',
  'website development': 'website-development',
};

const normalizeCourseValue = (course) => {
  const normalizedInput = course.trim();
  return courseValuesByLabel[normalizedInput.toLowerCase()] || normalizedInput;
};

export const createCourseInquiry = async (req, res, next) => {
  try {
    const { fullName, phone, email, course, batch, message } = req.body;

    if (!fullName?.trim() || !phone?.trim() || !email?.trim() || !course) {
      return res.status(400).json({
        success: false,
        message: 'Full name, phone, email and course are required.'
      });
    }

    const inquiry = await CourseInquiry.create({
      fullName,
      phone,
      email,
      course: normalizeCourseValue(course),
      batch: batch || '',
      message: message || ''
    });

    await sendFormNotification({
      subject: `New course enrollment: ${course}`,
      replyTo: email,
      fields: [
        ['Form', 'Courses enrollment'],
        ['Name', fullName],
        ['Phone', phone],
        ['Email', email],
        ['Course', course],
        ['Batch', batch || 'Not selected'],
        ['Message', message || ''],
      ],
    });

    return res.status(201).json({
      success: true,
      message: 'Your enrollment request has been submitted successfully.',
      data: { id: inquiry._id }
    });
  } catch (error) {
    next(error);
  }
};

