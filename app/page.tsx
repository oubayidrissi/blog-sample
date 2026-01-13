import Image from "next/image";
import Link from "next/link";


export default function Home() {
  return (
    <div className="container mt-12 space-y-12">
        <section className="relative">
          <div className="bg-yellow-100 rounded-2xl flex flex-col md:flex-row gap-8 p-6 md:p-12">
            <Image
              className="object-cover rounded-2xl w-full md:w-1/2"
              src="/image.png"
              width={500}
              height={500}
              alt="Hero image"
            />

            <div className="flex flex-col justify-center">
              <h1 className="text-2xl md:text-4xl font-bold">
                Welcome to My Next.js App!
              </h1>

              <p className="mt-4 text-gray-700">
                This is a sample application built with Next.js. Explore the features and enjoy building your own applications!
              </p>
            </div>

          </div>
        </section>
        <section className="relative">
          <div className="my-12 py-12">
            <h2 className="text-xl md:text-2xl font-semibold mb-4">Features</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              <li>Server-side rendering for fast performance</li>
              <li>API routes for backend functionality</li>
              <li>Built-in CSS and Sass support</li>
              <li>Image optimization with the Image component</li>
            </ul>
          </div>
        </section>
    </div>
  );
}