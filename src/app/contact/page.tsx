export default function ContactPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold mb-4 text-center">Contact Us</h2>
      <p className="text-lg text-center mb-6">
        Have questions about our shoes or need help with your order? We’re here
        to assist you!
      </p>

      {/* Contact Form */}
      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-2 border rounded"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="w-full p-2 border rounded"
        />
        <textarea
          placeholder="Your Message"
          rows={4}
          className="w-full p-2 border rounded"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Send Message
        </button>
      </form>

      {/* Contact Info */}
      <div className="mt-8 text-center">
        <p className="font-semibold">Or visit us at:</p>
        <p>789 Fashion Avenue, Style City</p>
        <p>Email: support@shoestyle.com</p>
        <p>Phone: +92 300 4567890</p>
      </div>
    </div>
  );
}
