import random
from typing import List, Tuple

SUITS = ["Hearts", "Diamonds", "Clubs", "Spades"]
RANKS = ["2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K", "A"]

class Card:
    def __init__(self, suit: str, rank: str):
        self.suit = suit
        self.rank = rank
    
    def to_dict(self):
        return {"suit": self.suit, "rank": self.rank}
    
    def __str__(self):
        return f"{self.rank} of {self.suit}"


class Deck:
    def __init__(self):
        self.cards: List[Card] = []
        self.reset()
    
    def reset(self):
        self.cards = [Card(suit, rank) for suit in SUITS for rank in RANKS]
        random.shuffle(self.cards)
    
    def deal(self) -> Card:
        if len(self.cards) == 0:
            self.reset()
        return self.cards.pop()


def calculate_hand_value(cards: List[Card]) -> int:
    value = 0
    aces = 0
    
    for card in cards:
        if card.rank in ["J", "Q", "K"]:
            value += 10
        elif card.rank == "A":
            aces += 1
            value += 11
        else:
            value += int(card.rank)
    
    while value > 21 and aces > 0:
        value -= 10
        aces -= 1
    
    return value


class BlackjackGame:
    def __init__(self):
        self.deck = Deck()
        self.player_hand: List[Card] = []
        self.dealer_hand: List[Card] = []
        self.game_over = False
        self.result = None
        self.bet = 10
    
    def start_new_game(self, bet: int = 10) -> dict:
        self.deck = Deck()
        self.player_hand = []
        self.dealer_hand = []
        self.game_over = False
        self.result = None
        self.bet = bet
        
        self.player_hand.append(self.deck.deal())
        self.dealer_hand.append(self.deck.deal())
        self.player_hand.append(self.deck.deal())
        self.dealer_hand.append(self.deck.deal())
        
        player_value = calculate_hand_value(self.player_hand)
        if player_value == 21:
            self.game_over = True
            self.result = "blackjack"
        
        return self.get_game_state()
    
    def hit(self) -> dict:
        if self.game_over:
            return self.get_game_state()
        
        self.player_hand.append(self.deck.deal())
        player_value = calculate_hand_value(self.player_hand)
        
        if player_value > 21:
            self.game_over = True
            self.result = "bust"
        elif player_value == 21:
            return self.stand()
        
        return self.get_game_state()
    
    def stand(self) -> dict:
        if self.game_over:
            return self.get_game_state()
        
        while calculate_hand_value(self.dealer_hand) < 17:
            self.dealer_hand.append(self.deck.deal())
        
        player_value = calculate_hand_value(self.player_hand)
        dealer_value = calculate_hand_value(self.dealer_hand)
        
        self.game_over = True
        
        if dealer_value > 21:
            self.result = "dealer_bust"
        elif player_value > dealer_value:
            self.result = "win"
        elif player_value < dealer_value:
            self.result = "lose"
        else:
            self.result = "tie"
        
        return self.get_game_state()
    
    def get_game_state(self) -> dict:
        player_value = calculate_hand_value(self.player_hand)
        
        if self.game_over:
            dealer_value = calculate_hand_value(self.dealer_hand)
            dealer_cards = [card.to_dict() for card in self.dealer_hand]
        else:
            dealer_value = None
            dealer_cards = [self.dealer_hand[0].to_dict(), {"suit": "hidden", "rank": "hidden"}]
        
        winnings = 0
        if self.result == "blackjack":
            winnings = int(self.bet * 1.5)
        elif self.result in ["win", "dealer_bust"]:
            winnings = self.bet
        elif self.result in ["lose", "bust"]:
            winnings = -self.bet
        
        return {
            "player_hand": [card.to_dict() for card in self.player_hand],
            "dealer_hand": dealer_cards,
            "player_value": player_value,
            "dealer_value": dealer_value,
            "game_over": self.game_over,
            "result": self.result,
            "bet": self.bet,
            "winnings": winnings
        }
    
    def get_hands_for_history(self) -> Tuple[str, str]:
        player_str = ", ".join([str(card) for card in self.player_hand])
        dealer_str = ", ".join([str(card) for card in self.dealer_hand])
        return player_str, dealer_str
