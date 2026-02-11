import React from "react";

const services = [
  { title: "Weight Training", description: "Build strength and tone muscles." },
  { title: "Cardio Classes", description: "High-intensity workouts to burn fat." },
  { title: "Yoga & Flexibility", description: "Improve mobility and reduce stress." },
  { title: "Personal Training", description: "Get 1-on-1 guidance from our experts." },
];

const Services = () => {
  return (
    <section className="py-20 px-4 bg-white text-gray-900">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">Our Programs</h2>
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, idx) => (
          <div key={idx} className="p-6 border rounded-lg hover:shadow-lg transition">
            <h3 className="text-2xl font-semibold mb-2">{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
