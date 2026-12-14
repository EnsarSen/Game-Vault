from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests
import os
from dotenv import load_dotenv
from pydantic import BaseModel

load_dotenv()

client_id = os.getenv("IDGB_CLIENT_ID")
client_secret = os.getenv("IDGB_CLIENT_SECRET")

app = FastAPI()


origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def get_token():
    token = requests.post(
        f"https://id.twitch.tv/oauth2/token?client_id={client_id}&client_secret={client_secret}&grant_type=client_credentials"
    )

    return token.json()


@app.get("/games/{game_name}")
def get_games(game_name: str):
    pytoken = get_token()

    bearer = pytoken["token_type"]
    headers = {
        "Client-ID": client_id,
        "Authorization": f"{bearer} {pytoken["access_token"]}",
    }

    url = "https://api.igdb.com/v4/games"

    games = requests.post(
        url,
        headers=headers,
        data=f'search "{game_name}"; fields name; limit 50; where version_parent = null & game_type = (0,8,9,10,11);',
    )

    return games.json()

@app.get("/selected_game/{selected_game_id}")
def get_game_details(selected_game_id: int):
    pytoken = get_token()
    
    bearer = pytoken["token_type"]
    headers = {
        "Client-ID": client_id,
        "Authorization": f"{bearer} {pytoken["access_token"]}",
    }
    
    url = "https://api.igdb.com/v4/games"
    
    selected_game = requests.post(
        url,
        headers=headers,
        data=f' fields name, involved_companies.developer,involved_companies.company.name, release_dates.human, cover.url, summary, genres.name, total_rating, id, platforms.name, first_release_date; limit 1; where id = {selected_game_id};',
    )
    
    return selected_game.json()
