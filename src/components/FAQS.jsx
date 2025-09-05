const faqs = [
  { question: "What are the opening hours?", answer: "We are open Mon-Fri 5:30-10:00pm Sat-Sun 6:00am-8:00pm for all members." },
  { question: "Is there parking facility?", answer: "Yes, Parking is available." },
  { question: "What about contract?", answer: "We have contract of 6 months" },
  { question: "What about cancellation?", answer:"Yes but we get refund 20% of the fee" },
  { question: "Is there trial period?" , answer: "Yes, we have 7-Day Trial"}
];

const FAQS = () => (
  <section className="py-20 bg-gray-50 text-center">
    <h2 className="text-3xl font-bold mb-10">Frequently Asked Questions</h2>
    <div className="max-w-3xl mx-auto space-y-4">
      {faqs.map((f, i) => (
        <details key={i} className="bg-white shadow-md p-4 rounded-lg text-left">
          <summary className="font-semibold cursor-pointer">{f.question}</summary>
          <p className="mt-2">{f.answer}</p>
        </details>
      ))}
    </div>
  </section>
);

export default FAQS;
