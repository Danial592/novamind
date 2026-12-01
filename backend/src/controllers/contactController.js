import Contact from '../models/Contact.js';
import { sendFormNotification } from '../utils/emailNotifications.js';

export const createContact = async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name?.trim() || !email?.trim() || !subject?.trim() || !message?.trim()) {
      return res.status(400).json({ success: false, message: 'Name, email, subject and message are required.' });
    }

    const contact = await Contact.create({ name, email, subject, message });

    await sendFormNotification({
      subject: `New website contact: ${subject}`,
      replyTo: email,
      fields: [
        ['Form', 'Contact'],
        ['Name', name],
        ['Email', email],
        ['Subject', subject],
        ['Message', message],
      ],
    });

    return res.status(201).json({
      success: true,
      message: 'Your message has been submitted successfully.',
      data: { id: contact._id }
    });
  } catch (error) {
    next(error);
  }
};
