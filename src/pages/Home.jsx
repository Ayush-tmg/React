import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />
      <h1 className="text-4xl font-bold mb-4">Welcome to the Home Page</h1>
      <p className="text-lg text-gray-700">
        This is a sample home page using Tailwind CSS with Vite and React.
      </p>
      <Footer />
    </div>
  );
}
