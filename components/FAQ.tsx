const faqs = [
  {
    q: "What is the minimum order quantity?",
    a: "Minimum bulk order starts from 30 units.",
  },
  {
    q: "Can I order multiple sizes?",
    a: "Yes, you can mix sizes in a single order.",
  },
  {
    q: "Do you provide delivery across India?",
    a: "Yes, we ship nationwide.",
  },
];

export default function FAQ() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-10 text-black">
          Frequently Asked Questions
        </h2>

        <div className="space-y-5">
          {faqs.map((faq,i) => (
            <details
              key={faq.q}
              className="bg-white rounded-xl p-5"
            >
              <summary className="font-semibold cursor-pointer">
               {faq.q}
              </summary>

              <p className="mt-3 text-gray-600">
                {faq.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}