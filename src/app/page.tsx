import Image from "next/image";

export default function Home() {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold text-center mb-6">
        Our Lovely Pets 🐶🐱
      </h1>

      <div className="grid sm:grid-cols-2 gap-6">

        {/* Pet 1 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/pet1.jpg"
            alt="Pet 1"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Dog Care</h2>
        </div>

        {/* Pet 2 */}
        <div className="bg-white p-4 rounded shadow text-center">
          <Image
            src="/pet2.jpg"
            alt="Pet 2"
            width={300}
            height={200}
            className="mx-auto rounded"
          />
          <h2 className="mt-2 font-semibold">Cat Care</h2>
        </div>

      </div>

    </div>
  );
}