from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from database import engine, get_db, Base
from models import PlayerStats, GameHistory
from game import BlackjackGame, calculate_hand_value
from pydantic import BaseModel

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

games = {}

class BetRequest(BaseModel):
    bet: int = 10

def get_or_create_stats(db: Session) -> PlayerStats:
    stats = db.query(PlayerStats).first()
    if not stats:
        stats = PlayerStats(player_name="Player")
        db.add(stats)
        db.commit()
        db.refresh(stats)
    return stats

@app.get("/api/stats")
def get_stats(db: Session = Depends(get_db)):
    stats = get_or_create_stats(db)
    return {
        "total_games": stats.total_games,
        "wins": stats.wins,
        "losses": stats.losses,
        "ties": stats.ties,
        "total_winnings": stats.total_winnings
    }

@app.post("/api/game/new")
def new_game(request: BetRequest, db: Session = Depends(get_db)):
    game = BlackjackGame()
    game_state = game.start_new_game(request.bet)
    game_id = id(game)
    games[game_id] = game
    
    if game_state["game_over"]:
        save_game_result(db, game, game_state)
    
    return {"game_id": game_id, **game_state}

@app.post("/api/game/{game_id}/hit")
def hit(game_id: int, db: Session = Depends(get_db)):
    if game_id not in games:
        return {"error": "Game not found"}
    
    game = games[game_id]
    game_state = game.hit()
    
    if game_state["game_over"]:
        save_game_result(db, game, game_state)
    
    return game_state

@app.post("/api/game/{game_id}/stand")
def stand(game_id: int, db: Session = Depends(get_db)):
    if game_id not in games:
        return {"error": "Game not found"}
    
    game = games[game_id]
    game_state = game.stand()
    
    if game_state["game_over"]:
        save_game_result(db, game, game_state)
    
    return game_state

@app.get("/api/history")
def get_history(db: Session = Depends(get_db)):
    history = db.query(GameHistory).order_by(GameHistory.played_at.desc()).limit(10).all()
    return [
        {
            "id": h.id,
            "player_hand": h.player_hand,
            "dealer_hand": h.dealer_hand,
            "player_score": h.player_score,
            "dealer_score": h.dealer_score,
            "result": h.result,
            "bet_amount": h.bet_amount,
            "winnings": h.winnings
        }
        for h in history
    ]

def save_game_result(db: Session, game: BlackjackGame, game_state: dict):
    stats = get_or_create_stats(db)
    stats.total_games += 1
    
    if game_state["result"] in ["win", "dealer_bust", "blackjack"]:
        stats.wins += 1
    elif game_state["result"] in ["lose", "bust"]:
        stats.losses += 1
    else:
        stats.ties += 1
    
    stats.total_winnings += game_state["winnings"]
    
    player_hand_str, dealer_hand_str = game.get_hands_for_history()
    
    history = GameHistory(
        player_hand=player_hand_str,
        dealer_hand=dealer_hand_str,
        player_score=game_state["player_value"],
        dealer_score=game_state["dealer_value"] or calculate_hand_value(game.dealer_hand),
        result=game_state["result"],
        bet_amount=game_state["bet"],
        winnings=game_state["winnings"]
    )
    db.add(history)
    db.commit()

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
