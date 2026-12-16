
import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function ScrollTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShow(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: "smooth",
        })
      }
      aria-label="Scroll to top"
      title="Scroll to top"
      className="fixed bottom-8 right-8 bg-[#83BDB5] text-[#121827] p-4 rounded-full shadow-lg hover:bg-[#B8DAD4] hover:-translate-y-1 transition-all duration-300 z-50"
    >
      <FaArrowUp size={18} />
    </button>
  );
}

export default ScrollTop;
