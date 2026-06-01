const steps = [
  {
    number: "01",
    title: "Submit your enquiry",
    desc: "Tell us what you need by filling up a quick form.",
  },
  {
    number: "02",
    title: "Personalized quote",
    desc: "Our team will share options and pricing tailored to your requirements",
  },
  {
    number: "03",
    title: "Confirmation & Delivery",
    desc: "Discuss and confirm the order and enjoy your bulk savings",
  },
];

export default function Process() {
  return (
    <section className="bg-gray-50 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12 text-black">
          How It Works
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step) => (
            <div
              key={step.number}
              className="bg-white rounded-2xl p-8 shadow-sm"
            >
              <div className="text-5xl font-bold text-orange-500">
                {step.number}
              </div>

              <h3 className="text-2xl font-semibold mt-4">
                {step.title}
              </h3>

              <p className="text-gray-600 mt-3">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}