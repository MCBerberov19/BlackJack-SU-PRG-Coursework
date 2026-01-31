from sqlalchemy import Column, Integer, String, DateTime
from sqlalchemy.sql import func
from database import Base

class PlayerStats(Base):
    __tablename__ = "player_stats"
    
    id = Column(Integer, primary_key=True, index=True)
    player_name = Column(String, default="Player", index=True)
    total_games = Column(Integer, default=0)
    wins = Column(Integer, default=0)
    losses = Column(Integer, default=0)
    ties = Column(Integer, default=0)
    total_winnings = Column(Integer, default=0)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())


class GameHistory(Base):
    __tablename__ = "game_history"
    
    id = Column(Integer, primary_key=True, index=True)
    player_hand = Column(String)
    dealer_hand = Column(String)
    player_score = Column(Integer)
    dealer_score = Column(Integer)
    result = Column(String)
    bet_amount = Column(Integer, default=10)
    winnings = Column(Integer, default=0)
    played_at = Column(DateTime(timezone=True), server_default=func.now())
