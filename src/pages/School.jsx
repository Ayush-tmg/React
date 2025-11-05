import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export default function School() {
  return (
    <div>
      <Navbar />
      <h1 className="text-4xl font-bold mb-4">Welcome to the School Page</h1>
      <p className="text-lg text-blue-700">
        This is a sample school page using Tailwind CSS with Vite and React.
      </p>
      <Footer />
    </div>
  );
}
