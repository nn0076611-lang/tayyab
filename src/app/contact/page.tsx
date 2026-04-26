export default function Contact() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-4">Book Service 📝</h1>

      <form className="max-w-md mx-auto flex flex-col gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-2 border rounded"
        />

        <input
          type="text"
          placeholder="Pet Type (Dog/Cat)"
          className="p-2 border rounded"
        />

        <select className="p-2 border rounded">
          <option>Select Service</option>
          <option>Grooming</option>
          <option>Training</option>
          <option>Boarding</option>
        </select>

        <button className="bg-green-600 text-white p-2 rounded hover:bg-green-700">
          Book Now
        </button>

      </form>

    </div>
  );
}