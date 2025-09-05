import { useState } from "react";
import emailjs from "@emailjs/browser";
import toast, { Toaster } from "react-hot-toast";

const ContactForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    interest: "",
    preferredTime: "",
    message: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await emailjs.send(
        "service_efhkl9h",     // your EmailJS service ID
        "template_kgcucyg",    // your EmailJS template ID
        form,
        "UnpNHe9MgYyw83DG8"    // your EmailJS public key
      );

      toast.success("Message sent successfully!", {duration:5000 }); // ✅ toast notification
      setForm({ name: "", email: "", interest: "", preferredTime: "", message: "" });
    } catch (err) {
      console.error("EmailJS Error:", err);
      toast.error("Failed to send message. Try again."); // ✅ toast error
    }
  };

  return (
    <section className="py-20 bg-gray-100 text-center">
      {/* Toast container */}
      <Toaster position="top-right" reverseOrder={false} />

      <h2 className="text-3xl font-bold mb-10">Contact / Interest Form</h2>

      <form
        onSubmit={handleSubmit}
        className="max-w-xl mx-auto space-y-4 text-left"
      >
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          className="w-full p-3 rounded border"
          required
        />
        <input
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Email"
          className="w-full p-3 rounded border"
          required
        />
        <select
          name="interest"
          value={form.interest}
          onChange={handleChange}
          className="w-full p-3 rounded border"
        >
          <option value="">Select Interest</option>
          <option value="Tour">Tour</option>
          <option value="7-Day Trial">7-Day Trial</option>
          <option value="Membership">Membership</option>
        </select>
        <input
          type="time"
          name="preferredTime"
          value={form.preferredTime}
          onChange={handleChange}
          className="w-full p-3 rounded border"
          required
        />
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Message"
          className="w-full p-3 rounded border"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-700 transition"
        >
          Submit
        </button>
      </form>
    </section>
  );
};

export default ContactForm;
