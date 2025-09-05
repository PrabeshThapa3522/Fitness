const images = [
  "/weight_area.png",
  "/cardio.png",
  "/spin_room.png",
  "/Pt_Bay.png",
  "/fit_reception.png",
  "/class_studio.png"
];

const Gallery = () => (
  <section className="py-20 text-center">
    <h2 className="text-3xl font-bold mb-10">Gallery</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 px-4">
      {images.map((img, i) => (
        <img key={i} src={img} alt="Gym" className="rounded-lg shadow-md object-cover w-full h-48"/>
      ))}
    </div>
  </section>
);

export default Gallery;
