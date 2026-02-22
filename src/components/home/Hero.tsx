import HeroImage from "../../assets/Hero.png";
import Fiction from "../../assets/Fiction-Card.png";
import NonFiction from "../../assets/NonFiction-Card.png";
import SelfImprovement from "../../assets/SelfImprovement-Card.png";
import Finance from "../../assets/Finance-Card.png";
import ScienceTech from "../../assets/ScienceTech-Card.png";
import Education from "../../assets/Education-Card.png";

const Hero = () => {
  const cards = [
    {
      id: 1,
      title: "Fiction",
      image: Fiction,
    },
    {
      id: 2,
      title: "Non-Fiction",
      image: NonFiction,
    },
    {
      id: 3,
      title: "Self Improvement",
      image: SelfImprovement,
    },
    {
      id: 4,
      title: "Finance",
      image: Finance,
    },
    {
      id: 5,
      title: "Science & Technology",
      image: ScienceTech,
    },
    {
      id: 6,
      title: "Education",
      image: Education,
    },
  ];
  return (
    <section className="flex flex-col items-center justify-center pt-12">
      {/* HERO IMAGE */}
      <div className="w-300 h-110.25 flex items-center justify-center">
        <img
          src={HeroImage}
          alt="Hero"
          className="w-full h-full object-cover rounded-xl"
        />
      </div>

      {/* CARD SECTION */}
      <div className="mt-12 grid grid-cols-6 gap-8 w-300">
        {cards.map((card) => (
          <div
            key={card.id}
            className="bg-white shadow-md rounded-xl p-4 hover:shadow-lg transition"
          >
            <img
              src={card.image}
              alt={card.title}
              className="w-full h-40 object-cover rounded-md"
            />
            <h3 className="mt-4 text-lg font-semibold text-center">
              {card.title}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero;
