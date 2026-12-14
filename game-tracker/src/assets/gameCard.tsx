import type { gameCardProps } from "../types/type";

export const GameCard = ({ game }: gameCardProps) => {
  const developers = game?.involved_companies?.filter((gameCompany) => {
    return gameCompany.developer;
  });

  const releaseDate = new Date(game.first_release_date * 1000).getUTCFullYear()

  
  return (
    <div className="game-card" id="gameBox">
      <h4 className="game-card" id="header">
        {game?.name}
      </h4>
      <img src={game?.cover?.url} alt="Image Of The Game" />
      <h6 className="game-card" id="developers">
        {developers?.map((developer) => {
          return developer.company.name;
        })}
      </h6>
      <h6 className="game-card" id="year">
        {releaseDate}
      </h6>
      <h5 className="game-card" id="rating">
        {game.total_rating === undefined
          ? "Not rated"
          : Math.round(game.total_rating) + "/100"}
      </h5>
      <h4 className="game-card" id="overView">
        Overview
      </h4>
      <p className="game-card" id="gameDescription">
        {game?.summary}
      </p>
    </div>
  );
};
