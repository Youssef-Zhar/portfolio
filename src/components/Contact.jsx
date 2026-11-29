import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Mail } from 'lucide-react';

const InputField = ({ label, name, type = "text", value, onChange, required = true, maxLength = 120, minLength }) => {
  const [focused, setFocused] = useState(false);

  return (
    <div className="relative group">
      <motion.label
        initial={false}
        animate={{
          y: (focused || value) ? -28 : 0,
          scale: (focused || value) ? 0.8 : 1,
          color: focused ? "var(--color-accent-blue)" : "rgba(156, 163, 175, 1)",
        }}
        className="absolute left-0 top-4 text-gray-400 pointer-events-none transition-colors duration-300 font-orbitron text-xs tracking-widest uppercase"
      >
        {label}
      </motion.label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        maxLength={maxLength}
        minLength={minLength}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full bg-transparent border-b-2 border-white/5 py-4 outline-none transition-all duration-500 focus:border-accent-blue font-light text-lg"
      />
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: focused ? 1 : 0 }}
        className="absolute bottom-0 left-0 right-0 h-0.5 bg-accent-blue origin-left shadow-[0_0_15px_rgba(0,242,255,0.5)]"
      />
    </div>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: ""
  });
  const [status, setStatus] = useState("idle"); // idle, submitting, success, error

  const handleChange = (e) => {
    setFormData((current) => ({ ...current, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!import.meta.env.VITE_WEB3FORMS_ACCESS_KEY) {
      setStatus("error");
      return;
    }
    setStatus("submitting");

    // Honeypot: ignore simple automated submissions without contacting Web3Forms.
    if (formData.website.trim()) {
      setStatus("success");
      return;
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY,
          name: formData.name.trim(),
          email: formData.email.trim(),
          message: formData.message.trim(),
          from_name: formData.name.trim(),
          subject: `Nouveau message de ${formData.name.trim()}: ${formData.subject.trim()}`
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "", website: "" });
      } else {
        console.error("Web3Forms Error:", result);
        setStatus("error");
      }
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent-blue/5 blur-[150px] -z-10"></div>

      <div className="mb-20 text-center">
        <h2 className="text-4xl md:text-7xl font-black mb-6 uppercase tracking-tighter">Parlons de <span className="text-accent-blue">Projet</span></h2>
        <p className="text-gray-500 uppercase tracking-[0.4em] text-xs font-bold font-orbitron">Ouvert aux opportunités junior et aux échanges autour de projets web</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h3 className="text-3xl font-black mb-8 uppercase tracking-widest">Travaillons <span className="text-accent-blue font-light italic">Ensemble</span></h3>
          <p className="text-gray-400 mb-12 text-lg font-light leading-relaxed">
            Vous avez un projet web ou une idée à concrétiser ? Je serais heureux d’échanger avec vous sur vos besoins et de voir comment mes compétences en développement frontend et backend peuvent contribuer à votre projet.
          </p>

          <div className="space-y-6">
            <a href="mailto:youssefzh850@gmail.com" className="flex items-center gap-6 p-6 glass-card rounded-3xl border border-white/5 hover:border-accent-blue/30 transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-accent-blue/10 flex items-center justify-center text-accent-blue group-hover:bg-accent-blue group-hover:text-black transition-all">
                <Mail size={24} />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Email Direct</p>
                <p className="text-lg font-bold text-white">youssefzh850@gmail.com</p>
              </div>
            </a>



            <div className="flex items-center gap-6 p-6 glass-card rounded-3xl border border-white/5">
              <div className="w-14 h-14 rounded-2xl bg-accent-purple/10 flex items-center justify-center text-accent-purple">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Localisation</p>
                <p className="text-lg font-bold text-white">Maroc</p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="glass-card p-10 md:p-16 rounded-[3.5rem] border border-white/5 relative group"
        >
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-accent-blue/5 blur-3xl -z-10 group-hover:bg-accent-blue/10 transition-all duration-700"></div>

          {status === "success" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 bg-accent-blue/20 rounded-full flex items-center justify-center mx-auto mb-8 text-accent-blue">
                <Send size={40} />
              </div>
              <h3 className="text-2xl font-black uppercase tracking-widest mb-4">Demande prise en charge</h3>
              <p className="text-gray-400 mb-8">Le service de formulaire a accepté votre demande. Je vous répondrai dès que possible.</p>
              <button
                onClick={() => setStatus("idle")}
                className="text-accent-blue font-orbitron text-xs tracking-widest uppercase hover:underline"
              >
                Envoyer un autre message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                <label htmlFor="website">Leave this field empty</label>
                <input id="website" name="website" type="text" value={formData.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
              </div>
              <div className="grid md:grid-cols-2 gap-12">
                <InputField
                  label="Votre Nom"
                  name="name"
                  minLength={2}
                  maxLength={80}
                  value={formData.name}
                  onChange={handleChange}
                />
                <InputField
                  label="Votre Email"
                  name="email"
                  type="email"
                  maxLength={254}
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <InputField
                label="Sujet"
                name="subject"
                minLength={3}
                maxLength={120}
                value={formData.subject}
                onChange={handleChange}
              />
              <div className="relative group">
                <label htmlFor="message" className="block text-gray-400 font-orbitron text-xs tracking-widest uppercase mb-4">
                  Votre Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  minLength={10}
                  maxLength={3000}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full bg-white/5 border border-white/5 rounded-3xl p-6 outline-none focus:border-accent-blue/50 transition-all duration-500 text-lg font-light resize-none"
                ></textarea>
              </div>

              <motion.button
                type="submit"
                disabled={status === "submitting"}
                whileHover={{ scale: 1.02, boxShadow: "0 0 40px rgba(0, 242, 255, 0.4)" }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-6 bg-accent-blue text-black rounded-full font-orbitron font-black text-xs tracking-[0.4em] hover:bg-white transition-all shadow-xl shadow-accent-blue/10 relative overflow-hidden group/btn ${status === "submitting" ? "opacity-50 cursor-not-allowed" : ""}`}
              >
                {status === "submitting" ? "ENVOI EN COURS..." : "ENVOYER LE MESSAGE"}
                <motion.div
                  animate={{ x: ["-100%", "200%"] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="absolute top-0 left-0 w-1/3 h-full bg-white/20 skew-x-12 z-0"
                />
              </motion.button>

              {status === "error" && (
                <p className="text-red-500 text-xs text-center font-orbitron uppercase tracking-widest mt-4">
                  Une erreur est survenue. Veuillez réessayer.
                </p>
              )}
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
