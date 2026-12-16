import React, { useState, useRef } from "react";
import emailjs from '@emailjs/browser';
import "./ContactForm.css";
import { useContent, useTexts } from "../../context/content-context";

const ContactForm = () => {
  const form = useRef();
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    project_type: "",
    budget: "",
    message: ""
  });

  const [status, setStatus] = useState("");
  const { settings } = useContent();
  const langObj = useTexts("contactForm");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const result = await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form.current,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      if (result.text === 'OK') {
        setStatus("success");
        // Conversión para la analítica (Umami): formulario enviado y de qué tipo de proyecto
        window.umami?.track("formulario_enviado", { tipo: formData.project_type || "sin_tipo", presupuesto: formData.budget || "sin_presupuesto" });
        setFormData({ user_name: "", user_email: "", project_type: "", budget: "", message: "" });
        
        // Reset form after 3 seconds
        setTimeout(() => {
          setStatus("");
        }, 3000);
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error('Error sending email:', error);
      setStatus("error");
      
      // Reset error status after 3 seconds
      setTimeout(() => {
        setStatus("");
      }, 3000);
    }
  };

  return (
    <div className="contact-form">
      <div className="contact-form-row">
        <div className="contact-form-row-copy-item">
          <p className="primary sm">{langObj.primary}</p>
        </div>
        <div className="contact-form-row-copy-item">
          <p className="primary sm">{langObj.secondary}</p>
        </div>
        <div className="contact-form-row-copy-item">
          <p className="primary sm">© {new Date().getFullYear()}</p>
        </div>
      </div>

      <div className="contact-form-row">
        <div className="contact-form-col">
          <div className="contact-form-header">
            <h3>{langObj.header}</h3>

            <p>
              {langObj.message}
            </p>
          </div>

          <div className="contact-form-availability">
            <p className="primary sm">{langObj.available}</p>
            <p className={`primary sm status-message ${status}`}>
              {status === "success" && langObj.success}
              {status === "error" && langObj.error.replace("{email}", settings.email)}
            </p>
          </div>
        </div>

        <form ref={form} className="contact-form-col" onSubmit={handleSubmit}>
          <div className="form-item">
            <input
              type="text"
              name="user_name"
              placeholder={langObj.namePlaceholder}
              value={formData.user_name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-item">
            <input
              type="email"
              name="user_email"
              placeholder={langObj.emailPlaceholder}
              value={formData.user_email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-item form-item-split">
            <select
              name="project_type"
              aria-label={langObj.projectTypeLabel}
              value={formData.project_type}
              onChange={handleChange}
            >
              <option value="">{langObj.projectTypeLabel}</option>
              {langObj.projectTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <select
              name="budget"
              aria-label={langObj.budgetLabel}
              value={formData.budget}
              onChange={handleChange}
            >
              <option value="">{langObj.budgetLabel}</option>
              {langObj.budgets.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
          </div>

          <div className="form-item">
            <textarea
              name="message"
              rows={6}
              placeholder={langObj.messagePlaceholder}
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-item">
            <button 
              className="btn" 
              type="submit"
              disabled={status === "sending"}
            >
              {status === "sending" ? langObj.sending : langObj.send}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ContactForm;
