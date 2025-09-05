const classes = [
  { name: "HIIT", description: "Improve flexibility & balance" },
  { name: "Strength", description: "High-intensity fat burning" },
  { name: "Yoga", description: "Build muscle and power" },
  { name: "Spin", description: "Intense cardio cycling workout (sweat, burn calories, endurance)."},
  { name: "Pilates",description:"Controlled strength & flexibility workout (core, posture, balance)"}
];

const Classes = () => (
  <section className="py-20 text-center">
    <h2 className="text-3xl font-bold mb-10">Our Classes</h2>
    <div className="flex flex-wrap justify-center gap-6">
      {classes.map((c, i) => (
        <div key={i} className="bg-white shadow-md p-6 rounded-lg w-64">
          <h3 className="text-xl font-semibold mb-2">{c.name}</h3>
          <p>{c.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Classes;
