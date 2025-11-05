import react from "../assets/react.svg";

export default function Navbar() {
  return (
    <nav className="text-white">
      <img src={react} alt="" srcset="" />
      <input type="text" />
      <button>Learn</button>
      <button>Reference</button>
      <button>Community</button>
      <button>Blog</button>
    </nav>
  );
}
