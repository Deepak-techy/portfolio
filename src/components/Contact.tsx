import { useState } from 'react';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaSpinner } from 'react-icons/fa';
import { contactSubmit } from '../apis/index.js';

const Contact = () => {
  // Form state management
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  // UI state management
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<null | 'success' | 'error'>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Handle input changes
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Form validation
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));

      const response = await contactSubmit(formData);

      if (response.err) throw new Error();

      // Reset form on success
      setFormData({ name: '', email: '', message: '' });
      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl shadow-lg mx-auto max-w-4xl w-full p-6 md:p-10 mt-20 text-white"
    >
      <h2
        className="text-4xl font-bold text-center border-b-4 border-teal-400 pb-2 mb-10"
        data-aos="fade-up"
      >
        Contact Me
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="flex flex-col justify-center gap-6" data-aos="fade-left">
          <div className="flex items-center gap-4">
            <FaEnvelope className="text-teal-400 text-2xl" />
            <p className="break-words">deepakkalita@gmail.com</p>
          </div>
          <div className="flex items-center gap-4">
            <FaPhoneAlt className="text-teal-400 text-2xl" />
            <p>+91 9999999999</p>
          </div>
          <div className="flex items-center gap-4">
            <FaMapMarkerAlt className="text-teal-400 text-2xl" />
            <p>Guwahati, Assam, India</p>
          </div>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-6" data-aos="fade-right" noValidate>
          {/* Success/Error Messages */}
          {submitStatus === 'success' && (
            <div className="bg-green-600 text-white p-3 rounded-xl text-center">
              Message sent successfully! I'll get back to you soon.
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="bg-red-600 text-white p-3 rounded-xl text-center">
              Failed to send message. Please try again.
            </div>
          )}

          {/* Name Input */}
          <div>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your Name"
              className={`w-full px-5 py-3 rounded-xl bg-[#1E293B] text-white focus:outline-none focus:ring-2 transition-all duration-200 ${
                errors.name ? 'focus:ring-red-400 border border-red-400' : 'focus:ring-teal-400'
              }`}
              autoComplete="name"
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email Input */}
          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Your Email"
              className={`w-full px-5 py-3 rounded-xl bg-[#1E293B] text-white focus:outline-none focus:ring-2 transition-all duration-200 ${
                errors.email ? 'focus:ring-red-400 border border-red-400' : 'focus:ring-teal-400'
              }`}
              autoComplete="email"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Message Textarea */}
          <div>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your Message"
              rows={5}
              maxLength={500}
              className={`w-full px-5 py-3 rounded-xl bg-[#1E293B] text-white focus:outline-none focus:ring-2 resize-none transition-all duration-200 ${
                errors.message ? 'focus:ring-red-400 border border-red-400' : 'focus:ring-teal-400'
              }`}
            />
            {errors.message && <p className="text-red-400 text-sm mt-1">{errors.message}</p>}
            <p className="text-gray-400 text-xs mt-1 text-right">{formData.message.length}/500 characters</p>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
              isSubmitting
                ? 'bg-gray-600 cursor-not-allowed'
                : 'bg-teal-500 hover:bg-teal-600 hover:shadow-lg transform hover:-translate-y-1'
            }`}
          >
            {isSubmitting ? (
              <>
                <FaSpinner className="animate-spin" />
                Sending...
              </>
            ) : (
              'Send Message'
            )}
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
