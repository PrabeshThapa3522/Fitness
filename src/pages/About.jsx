import React from "react";

const About = () => {
  return (
    <section className="py-20 bg-gray-50 text-gray-800">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-8">
          About GymPro
        </h1>
        <p className="text-lg md:text-xl text-center max-w-3xl mx-auto mb-12">
           Email: hello@pulsefit.com.au<br />
            Phone: +1 234 567 890<br />
            Address: Unit 2/11 Sample St, Brookvale NSW 2100<br/>
            Hours: Mon-Fri 5:30am-10:00pm; Sat-Sun 6:00apm-8:00pm<br/>
            Suburbs(service area): Sydney, manly, Dee Why, Mosman, Chatwood, Neutral Bay <br />
            Amenitites: 24/7 access(RFID), free parking, showers & lockers, PT, sauna <br />
            Plans: Starter ($19/wk), Plus ($29/wk), Elite ($39/wk)<br />
            Popular Classes: HIIT, Strength, Yoga, Spin, Pilates <br />
            USPs: No lock-in on trial, InBody scans, accredited PTs, community events.<br />
        </p>

        {/* Mission & Vision */}
        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p>
              To inspire and empower everyone to live a healthier, stronger, and
              happier life through fitness and wellness.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
            <p>
              To be the leading fitness center known for innovation, excellent
              service, and a positive impact on our community.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="mt-16 text-center">
          <h2 className="text-3xl font-bold mb-8">Meet Our Trainers</h2>
          <div className="flex flex-wrap justify-center gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 w-64">
              <img
                src="/images/trainer1.jpg"
                alt="Trainer 1"
                className="rounded-full w-32 h-32 mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-xl mb-2">John Doe</h3>
              <p>Strength & Conditioning Coach</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 w-64">
              <img
                src="/images/trainer2.jpg"
                alt="Trainer 2"
                className="rounded-full w-32 h-32 mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-xl mb-2">Jane Smith</h3>
              <p>Yoga & Flexibility Trainer</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 w-64">
              <img
                src="/images/trainer3.jpg"
                alt="Trainer 3"
                className="rounded-full w-32 h-32 mx-auto mb-4 object-cover"
              />
              <h3 className="font-semibold text-xl mb-2">Mike Johnson</h3>
              <p>Cardio & Endurance Coach</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
