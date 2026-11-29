import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const Home = () => {
  const [searchedGame, setSearchedGame] = useState<string>("");

  const getGames = async () => {
    const response = await fetch(`http://127.0.0.1:8000/games/${searchedGame}`);

    const games = await response.json();

    return games;
  };

  const { data: gameData } = useQuery({
    queryKey: ["game", searchedGame],
    queryFn: () => getGames(),
    enabled: searchedGame.length > 0,
  });

  console.log(gameData);

  return (
    <div>
      <input
        id="searchBar"
        onChange={(e) => {
          setSearchedGame(e.target.value);
        }}
      />
    </div>
  );
};

export default Home;
