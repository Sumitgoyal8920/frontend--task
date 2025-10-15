import "./Contact.css";
export default function Contact() {
  return (
    <section className="page">
      <h2>Contact Us</h2>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" required />
        <input type="email" placeholder="Your Email" required />
        <textarea placeholder="Your Message" rows="4"></textarea>
        <button type="submit">Send</button>
      </form>
    </section>
  );
}