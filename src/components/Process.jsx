const steps = [
  { title: "Tour", description: "A walk-through of the gym/fitness center." },
  { title: "Trial", description: "An app offering a 7-day free trial of premium features like custom workouts, live trainer sessions, or nutrition guidance." },
  { title: "Personalised Plan", description: "A fitness program tailored to the individual’s goals, body type, health conditions, and preferences." },
];

const Process = () => (
  <section className="py-20 bg-gray-50 text-center">
    <h2 className="text-3xl font-bold mb-10">How It Works</h2>
    <div className="flex flex-wrap justify-center gap-6">
      {steps.map((s, i) => (
        <div key={i} className="bg-white shadow-md p-6 rounded-lg w-64">
          <h3 className="text-xl font-semibold mb-2">{s.title}</h3>
          <p>{s.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Process;
