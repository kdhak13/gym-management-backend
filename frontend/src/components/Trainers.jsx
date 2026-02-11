import React from "react";

const trainers = [
  { name: "John Doe", specialty: "Weight Training", img: "https://via.placeholder.com/150" },
  { name: "Jane Smith", specialty: "Yoga & Flexibility", img: "https://via.placeholder.com/150" },
  { name: "Mike Johnson", specialty: "Cardio & HIIT", img: "https://via.placeholder.com/150" },
];

const Trainers = () => {
  return (
    <section className="py-20 px-4 bg-gray-100 text-gray-900">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-4xl font-bold">Meet Our Trainers</h2>
      </div>
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
        {trainers.map((trainer, idx) => (
          <div key={idx} className="p-6 bg-white rounded-lg shadow hover:shadow-lg transition text-center">
            <img
              src={trainer.img}
              alt={trainer.name}
              className="w-32 h-32 mx-auto rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">{trainer.name}</h3>
            <p className="text-gray-600">{trainer.specialty}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Trainers;
