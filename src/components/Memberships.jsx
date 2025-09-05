const memberships = [
  { name: "Starter", price: "$20/mo", features: ["Access to gym", "1 personal session"] },
  { name: "Plus", price: "$40/mo", features: ["Access to gym", "3 personal sessions", "Group classes"] },
  { name: "Elite", price: "$70/mo", features: ["All features", "Unlimited classes", "Diet plan"] },
];

const Memberships = () => (
  <section className="py-20 bg-gray-100 text-center">
    <h2 className="text-3xl font-bold mb-10">Membership Plans</h2>
    <div className="flex flex-wrap justify-center gap-6">
      {memberships.map((m, i) => (
        <div key={i} className="bg-white shadow-lg p-6 rounded-lg w-64">
          <h3 className="text-xl font-semibold mb-3">{m.name}</h3>
          <p className="text-2xl font-bold mb-4">{m.price}</p>
          <ul className="mb-4">
            {m.features.map((f, idx) => (
              <li key={idx} className="mb-1">{f}</li>
            ))}
          </ul>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
            Join Now
          </button>
        </div>
      ))}
    </div>
  </section>
);

export default Memberships;
