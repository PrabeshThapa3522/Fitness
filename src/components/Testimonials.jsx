const testimonials = [
  { 
    name: "Prabesh Thapa", 
    feedback: "Best gym experience ever!", 
    rating: 5, 
    suburb: "Chhauni" 
  },
  { 
    name: "Yugesh Shrestha", 
    feedback: "Trainers are very professional.", 
    rating: 4, 
    suburb: "Kalimati" 
  },
  { 
    name: "Bhabin Magar ", 
    feedback: "Clean and well-equipped gym.", 
    rating: 5, 
    suburb: "Thamel" 
  },
];

// ⭐ Reusable star rating renderer
const StarRating = ({ rating }) => (
  <div className="flex justify-center mb-2">
    {Array.from({ length: 5 }).map((_, i) => (
      <svg
        key={i}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 20 20"
        fill={i < rating ? "gold" : "lightgray"}
        className="w-5 h-5"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.955a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.37 2.449a1 1 0 00-.364 1.118l1.287 3.955c.3.921-.755 1.688-1.54 1.118l-3.37-2.449a1 1 0 00-1.175 0l-3.37 2.449c-.784.57-1.838-.197-1.539-1.118l1.287-3.955a1 1 0 00-.364-1.118L2.073 9.382c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.955z" />
      </svg>
    ))}
  </div>
);

const Testimonials = () => (
  <section className="py-20 bg-gray-100 text-center">
    <h2 className="text-3xl font-bold mb-10">Testimonials</h2>
    <div className="flex flex-wrap justify-center gap-6">
      {testimonials.map((t, i) => (
        <div key={i} className="bg-white shadow-md p-6 rounded-lg w-72">
          <StarRating rating={t.rating} />
          <p className="mb-4">"{t.feedback}"</p>
          <h4 className="font-semibold">{t.name}</h4>
          <p className="text-sm text-gray-500">{t.suburb}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Testimonials;

