import BentoCard from "./BentoCard";
import cardsData from "../data/cardsData";
import "./BentoGrid.scss";

const BentoGrid = () => {
  return (
    <div className="bento-grid">
      {cardsData.map(card => (
        <BentoCard key={card.id} {...card} />
      ))}
    </div>
  );
};

export default BentoGrid;
