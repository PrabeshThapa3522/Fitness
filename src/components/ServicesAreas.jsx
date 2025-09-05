const areas = ["Manly, Dee Why", "Mosman", "Chatswood", "Neutral Bay"];

const ServiceAreas = () => (
  <section className="py-20 text-center">
    <h2 className="text-3xl font-bold mb-10">Our Service Areas</h2>
    <div className="flex flex-wrap justify-center gap-6">
      {areas.map((area, i) => (
        <div key={i} className="bg-blue-600 text-white rounded-lg p-4 w-48">
          {area}
        </div>
      ))}
    </div>
  </section>
);

export default ServiceAreas;
