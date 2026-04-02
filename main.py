from fastapi import FastAPI, Depends, HTTPException, File, Form, UploadFile, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, schemas
from database import SessionLocal, engine
from auth import hash_password, verify_password
from pathlib import Path
import os
from sqlalchemy import func


# Create all the tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS for Expo / Emulator
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency to get the database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ---------------- SIGNUP ---------------- #
@app.post("/signup")
def signup(user: schemas.UserCreate, db: Session = Depends(get_db)):
    try:
        # Check if user, email, or phone number already exists
        existing_user = db.query(models.User).filter(models.User.username == user.username).first()
        existing_email = db.query(models.User).filter(models.User.email == user.email).first()
        existing_phone = db.query(models.User).filter(models.User.phone_number == user.phone_number).first()

        if existing_user:
            raise HTTPException(status_code=400, detail="Username already exists")
        if existing_email:
            raise HTTPException(status_code=400, detail="Email already registered")
        if existing_phone:
            raise HTTPException(status_code=400, detail="Phone number already registered")

        # Create new user if no conflicts
        new_user = models.User(
            username=user.username,
            hashed_password=hash_password(user.password),
            email=user.email,
            phone_number=user.phone_number
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        return {"message": "User created successfully"}

    except HTTPException as e:
        print(f"Error during signup: {e.detail}")
        raise e  # Re-raise the exception to ensure it's properly handled
    except Exception as e:
        print(f"Unexpected error during signup: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")

# ---------------- LOGIN ---------------- #
@app.post("/login")
def login(user: schemas.UserLogin, db: Session = Depends(get_db)):
    db_user = db.query(models.User).filter(models.User.username == user.username).first()

    if not db_user:
        raise HTTPException(status_code=400, detail="Invalid credentials")

    if not verify_password(user.password, db_user.hashed_password):
        raise HTTPException(status_code=400, detail="Invalid credentials")

    return {"message": "Login successful"}


# ---------------- IMAGE UPLOAD ---------------- #
UPLOAD_FOLDER = "uploads"
Path(UPLOAD_FOLDER).mkdir(parents=True, exist_ok=True)

@app.post("/upload-image")
async def upload_image(
    title: str = Form(...),
    type: str = Form(...),
    state: str = Form(...),
    image: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    try:
        # Save the image to the local folder
        file_location = os.path.join(UPLOAD_FOLDER, image.filename)
        with open(file_location, "wb") as f:
            f.write(image.file.read())

        # Create a new gallery item in the database with image metadata
        new_item = models.GalleryItem(
            title=title,
            type=type,
            state=state,
            image_uri=f"/{file_location}",  # Storing the image URI
        )

        db.add(new_item)
        db.commit()
        db.refresh(new_item)

        return {"message": "Image uploaded successfully", "item": new_item}

    except Exception as e:
        print(f"Error uploading image: {e}")
        raise HTTPException(status_code=500, detail="Internal Server Error")

@app.get("/get-user-uploads")
def get_user_uploads(db: Session = Depends(get_db)):
    # Fetch user uploads from the database
    uploads = db.query(models.GalleryItem).all()  # Assuming GalleryItem model exists
    return uploads

@app.get("/get-gallery-items")
def get_gallery_items(db: Session = Depends(get_db)):
    # Fetch all gallery items (existing ones)
    gallery_items = db.query(models.GalleryItem).all()  # Assuming the model for gallery items exists
    return gallery_items


# ---------------- RATINGS ---------------- #


@app.get("/ratings/{city}")
def get_ratings(city: str, user_id: int = Query(None), db: Session = Depends(get_db)):
    """
    Returns:
    - average ratings per item
    - user's own rating if user_id is provided
    """
    # 1. Average ratings per item
    avg_query = db.query(
        models.Rating.type,
        models.Rating.name,
        func.avg(models.Rating.rating).label("avg_rating")
    ).filter(models.Rating.city == city).group_by(models.Rating.type, models.Rating.name).all()

    avg_ratings = {"places": {}, "foods": {}}
    for r in avg_query:
        avg_ratings[r.type][r.name] = round(r.avg_rating, 1)

    # 2. User-specific ratings
    user_ratings = {}
    if user_id:
        user_query = db.query(models.Rating).filter(
            models.Rating.city == city,
            models.Rating.user_id == user_id
        ).all()
        for r in user_query:
            if r.type not in user_ratings:
                user_ratings[r.type] = {}
            user_ratings[r.type][r.name] = r.rating

    return {"average": avg_ratings, "user": user_ratings}
    return response

@app.post("/rate")
def rate_item(rating: schemas.RatingCreate, db: Session = Depends(get_db)):
    """
    If the user has rated the item, update it.
    Otherwise, create a new rating.
    """
    existing = db.query(models.Rating).filter(
        models.Rating.city == rating.city,
        models.Rating.type == rating.type,
        models.Rating.name == rating.name,
        models.Rating.user_id == rating.user_id
    ).first()

    if existing:
        existing.rating = rating.rating
        db.commit()
        db.refresh(existing)
        return {"message": "Rating updated"}

    new_rating = models.Rating(
        city=rating.city,
        type=rating.type,
        name=rating.name,
        rating=rating.rating,
        user_id=rating.user_id
    )
    db.add(new_rating)
    db.commit()
    db.refresh(new_rating)
    return {"message": "Rating created"}