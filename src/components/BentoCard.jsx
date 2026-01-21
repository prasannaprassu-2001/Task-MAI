import "./BentoCard.scss";

const BentoCard = ({ image, title, id }) => {
  return (
    <div className={`bento-card card-${id}`}>

      <img src={image} alt={title} />

      <div className="overlay">
        <h3>{title}</h3>
      </div>
    </div>
  );
};

export default BentoCard;
