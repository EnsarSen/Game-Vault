import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { GameCard } from "../assets/gameCard";
import type {gameNeed} from "../types/type" 
const Home = () => {
  const [searchedGame, setSearchedGame] = useState<string>("");
  const [selectedGame, setSelectedGame] = useState<number>()
  const getGames = async () => {
    const response = await fetch(`http://127.0.0.1:8000/games/${searchedGame}`);

    const games = await response.json();

    return games;
  };

  const getSelectedGame = async () => {
    console.log("Fetching game:", selectedGame);
    const response = await fetch (`http://127.0.0.1:8000/selected_game/${selectedGame}`)
    console.log("Response status:", response.status);
   
    const game = await response.json();
    
    return game;
  };

  const { data: gamesData } = useQuery({
    queryKey: ["games", searchedGame],
    queryFn: () => getGames(),
    enabled: searchedGame?.length > 0,
  });
  
  const {data: gameData } = useQuery ({
    queryKey: ["game", selectedGame],
    queryFn: () => getSelectedGame(),
    enabled: (selectedGame ?? 0) > 0,
  });

  console.log(gamesData);
  console.log(selectedGame);
  console.log(gameData)
  return (
    <div>
     <input id="searchBar" placeholder="Enter game" value={searchedGame}onChange={(e) => {setSearchedGame(e.target.value); }}/>
    
      {gamesData?.map((games: gameNeed) =>(
        <div key={games.id}>
        <button id="searchedButton" onClick={() => {setSelectedGame(games.id); setSearchedGame("")}}>{games.name}</button>
        </div>
      ))}
     { gameData != undefined && <GameCard game={gameData[0]}/>}
      
         
      
      

    </div>
  );
};

export default Home;
