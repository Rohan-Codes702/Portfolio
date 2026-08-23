import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MailSentIcon } from "./Icons.jsx";

export default function ContactForm({ email }) {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null); // null | "success" | "error"

  const validate = () => {
    const errs = {};
    if (!values.name.trim()) errs.name = "Please enter your name.";
    if (!values.email.trim()) {
      errs.email = "Please enter your email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
      errs.email = "Please enter a valid email address.";
    }
    if (!values.message.trim()) errs.message = "Please write a short message.";
    else if (values.message.trim().length < 10) errs.message = "Message should be at least 10 characters.";
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      setStatus("error");
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n— ${values.name} (${values.email})`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    setStatus("success");
    setValues({ name: "", email: "", message: "" });
  };

  return (
    <form className="contact-form" noValidate onSubmit={handleSubmit} aria-label="Contact form">

      <div className={`form-field${errors.name ? " has-error" : ""}`}>
        <label htmlFor="cf-name">Name</label>
        <input
          id="cf-name"
          name="name"
          type="text"
          placeholder="Your name"
          value={values.name}
          onChange={handleChange}
          aria-describedby={errors.name ? "cf-name-err" : undefined}
          aria-invalid={!!errors.name}
        />
        {errors.name && <span className="field-error" id="cf-name-err" role="alert">{errors.name}</span>}
      </div>

      <div className={`form-field${errors.email ? " has-error" : ""}`}>
        <label htmlFor="cf-email">Email</label>
        <input
          id="cf-email"
          name="email"
          type="email"
          placeholder="you@example.com"
          value={values.email}
          onChange={handleChange}
          aria-describedby={errors.email ? "cf-email-err" : undefined}
          aria-invalid={!!errors.email}
        />
        {errors.email && <span className="field-error" id="cf-email-err" role="alert">{errors.email}</span>}
      </div>

      <div className={`form-field${errors.message ? " has-error" : ""}`}>
        <label htmlFor="cf-message">Message</label>
        <textarea
          id="cf-message"
          name="message"
          rows="5"
          placeholder="Tell me about the role or project..."
          value={values.message}
          onChange={handleChange}
          aria-describedby={errors.message ? "cf-msg-err" : undefined}
          aria-invalid={!!errors.message}
        />
        {errors.message && <span className="field-error" id="cf-msg-err" role="alert">{errors.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary form-submit">
        Send Message
      </button>

      <AnimatePresence>
        {status === "success" && (
          <motion.div
            className="form-status success"
            role="status"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <MailSentIcon width="16" height="16" />
            Your email app is opening — thanks for reaching out!
          </motion.div>
        )}
        {status === "error" && (
          <motion.div
            className="form-status error"
            role="alert"
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
          >
            Please fix the highlighted fields above.
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
