import { memo } from "react";
import { Plus } from "lucide-react";
import { formatMoney } from "../utils/formatters";

function GameCard({ game, onAdd }) {
  return (
    <article className="game-card">
      <div className="game-image">
        <img src={game.image} alt={game.name} loading="lazy" />
        <span>{game.tag}</span>
      </div>
      <div className="game-body">
        <small>{game.category}</small>
        <h3>{game.name}</h3>
        <p>{game.description}</p>
        <div className="game-bottom">
          <b>
            {formatMoney(game.price)} <small>/ rental</small>
          </b>
          <button onClick={() => onAdd(game.id)} className="add-btn">
            <Plus size={17} /> Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default memo(GameCard);
