import React from "react";

const testimonials = [
  { name: "Alice", feedback: "Best gym ever! Trainers are very supportive." },
  { name: "Bob", feedback: "Clean, modern, and motivating environment." },
  { name: "Charlie", feedback: "I achieved my fitness goals faster than expected!" },
];

const Testimonials = () => {
  return (
    <section className="py-20 px-4 bg-white text-gray-900">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">What Our Members Say</h2>
      </div>
      <div className="max-w-4xl mx-auto space-y-8">
        {testimonials.map((t, idx) => (
          <div key={idx} className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <p className="mb-4">"{t.feedback}"</p>
            <h3 className="font-semibold">- {t.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
