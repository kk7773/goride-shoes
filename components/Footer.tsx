export default function Contact() {
  return (
    <section className="bg-black text-white py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="font-bold text-xl mb-3">
            Contact Us
          </h3>

          <p>support@company.com</p>
          <p>+91 98765 43210</p>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-3">
            Fast Delivery
          </h3>

          <p>Quick dispatch across India.</p>
        </div>

        <div>
          <h3 className="font-bold text-xl mb-3">
            Trusted Quality
          </h3>

          <p>Thousands of happy customers.</p>
        </div>
      </div>
    </section>
  );
}