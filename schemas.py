from pydantic import BaseModel

class UserCreate(BaseModel):
    username: str
    password: str
    email: str  # Added email field
    phone_number: str  # Added phone number field

class UserLogin(BaseModel):
    username: str
    password: str


class RatingBase(BaseModel):
    city: str
    type: str  # "places" or "foods"
    name: str
    rating: float

class RatingCreate(RatingBase):
    user_id: int  # Required to track who submitted it

class RatingResponse(RatingBase):
    id: int
    user_id: int

    class Config:
        orm_mode = True