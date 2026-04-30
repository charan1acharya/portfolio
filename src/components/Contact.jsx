import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend
} from "react-icons/fi";
import { profile } from "../data/profile.js";

const initialFormState = {
  name: "",
  email: "",
  subject: "",
  message: ""
};

const contactItems = [
  {
    icon: <FiMail />,
    label: "Email",
    value: profile.email
  },
  {
    icon: <FiPhone />,
    label: "Phone",
    value: profile.phone
  },
  {
    icon: <FiMapPin />,
    label: "Location",
    value: profile.location
  },
  {
    icon: <FiCheckCircle />,
    label: "Status",
    value: "Open to Opportunities"
  }
];

function validateForm(formData) {
  const errors = {};
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (formData.name.trim().length < 2) {
    errors.name = "Please enter your full name.";
  }

  if (!emailPattern.test(formData.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (formData.message.trim().length < 20) {
    errors.message = "Please write at least 20 characters.";
  }

  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState(initialFormState);
  const [formErrors, setFormErrors] = useState({});
  const [isSent, setIsSent] = useState(false);

  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((currentFormData) => ({
      ...currentFormData,
      [name]: value
    }));

    setFormErrors((currentErrors) => ({
      ...currentErrors,
      [name]: ""
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      setIsSent(false);
      return;
    }

    setIsSent(true);
    setFormErrors({});

    setTimeout(() => {
      setIsSent(false);
      setFormData(initialFormState);
    }, 4000);
  };

  return (
    <motion.section
      className="section"
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: "easeOut" }}
    >
      <p className="section-label">Contact</p>
      <h2 className="section-title">Let's Work Together</h2>
      <p className="section-subtitle">
        I'm actively looking for opportunities. Whether you have a project in
        mind or just want to connect, I'd love to hear from you.
      </p>

      <div className="contact-grid">
        <div className="contact-info">
          {contactItems.map((item) => (
            <div key={item.label} className="contact-item">
              <div className="contact-icon">{item.icon}</div>
              <div>
                <div className="contact-item-label">{item.label}</div>
                <div className="contact-item-val">{item.value}</div>
              </div>
            </div>
          ))}
        </div>

        <form className="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Your Name</label>
              <input
                className="form-input"
                name="name"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleInputChange}
                aria-invalid={Boolean(formErrors.name)}
              />
              {formErrors.name && (
                <span className="form-error">{formErrors.name}</span>
              )}
            </div>
            <div className="form-group">
              <label className="form-label">Your Email</label>
              <input
                className="form-input"
                name="email"
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={handleInputChange}
                aria-invalid={Boolean(formErrors.email)}
              />
              {formErrors.email && (
                <span className="form-error">{formErrors.email}</span>
              )}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Subject</label>
            <input
              className="form-input"
              name="subject"
              placeholder="Job Opportunity / Project / Collaboration"
              value={formData.subject}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Message</label>
            <textarea
              className="form-textarea"
              name="message"
              placeholder="Tell me about the opportunity or project..."
              value={formData.message}
              onChange={handleInputChange}
              aria-invalid={Boolean(formErrors.message)}
            />
            {formErrors.message && (
              <span className="form-error">{formErrors.message}</span>
            )}
          </div>

          {isSent ? (
            <div className="success-msg">
              <FiCheckCircle /> Message sent! I'll get back to you soon.
            </div>
          ) : (
            <button type="submit" className="submit-btn">
              Send Message <FiSend />
            </button>
          )}
        </form>
      </div>
    </motion.section>
  );
}
