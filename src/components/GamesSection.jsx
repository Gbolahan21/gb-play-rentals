import { memo } from "react";
import { ArrowRight } from "lucide-react";
import GameCard from "./GameCard";

function GamesSection({ games, showAll, onAdd, onViewAll }) {
  const visibleGames = showAll ? games : games.slice(0, 4);

  return (
    <section className="wrap games-section" id="games">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PICK YOUR PLAY</p>
          <h2>
            Find your next <em>favourite.</em>
          </h2>
          <p>From friendly competition to full-on game-night energy.</p>
        </div>
        {!showAll && (
          <button className="text-link" onClick={onViewAll}>
            View all games <ArrowRight size={17} />
          </button>
        )}
      </div>
      <div className="game-grid">
        {visibleGames.map((game) => (
          <GameCard key={game.id} game={game} onAdd={onAdd} />
        ))}
      </div>
    </section>
  );
}

export default memo(GamesSection);
