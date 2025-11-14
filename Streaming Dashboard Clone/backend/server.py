from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")


# Define Models
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class StatusCheckCreate(BaseModel):
    client_name: str


# Movie Models
class Movie(BaseModel):
    id: int
    title: str
    overview: Optional[str] = None
    poster_path: Optional[str] = None
    backdrop_path: Optional[str] = None
    release_date: Optional[str] = None
    vote_average: float = 0.0
    popularity: float = 0.0


class MovieDetail(Movie):
    runtime: Optional[int] = None
    genres: List[dict] = Field(default_factory=list)
    tagline: Optional[str] = None


# Mock movie data for demonstration
MOCK_MOVIES = [
    {
        "id": 1,
        "title": "The Shawshank Redemption",
        "overview": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        "poster_path": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1200",
        "release_date": "1994-09-23",
        "vote_average": 9.3,
        "popularity": 98.5,
        "runtime": 142,
        "genres": [{"id": 18, "name": "Drama"}, {"id": 80, "name": "Crime"}],
        "tagline": "Fear can hold you prisoner. Hope can set you free."
    },
    {
        "id": 2,
        "title": "The Godfather",
        "overview": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        "poster_path": "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=1200",
        "release_date": "1972-03-24",
        "vote_average": 9.2,
        "popularity": 95.3,
        "runtime": 175,
        "genres": [{"id": 18, "name": "Drama"}, {"id": 80, "name": "Crime"}],
        "tagline": "An offer you can't refuse."
    },
    {
        "id": 3,
        "title": "The Dark Knight",
        "overview": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.",
        "poster_path": "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=1200",
        "release_date": "2008-07-18",
        "vote_average": 9.0,
        "popularity": 92.1,
        "runtime": 152,
        "genres": [{"id": 28, "name": "Action"}, {"id": 80, "name": "Crime"}, {"id": 18, "name": "Drama"}],
        "tagline": "Why So Serious?"
    },
    {
        "id": 4,
        "title": "Pulp Fiction",
        "overview": "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        "poster_path": "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?w=1200",
        "release_date": "1994-10-14",
        "vote_average": 8.9,
        "popularity": 89.7,
        "runtime": 154,
        "genres": [{"id": 80, "name": "Crime"}, {"id": 53, "name": "Thriller"}],
        "tagline": "You won't know the facts until you've seen the fiction."
    },
    {
        "id": 5,
        "title": "Forrest Gump",
        "overview": "The presidencies of Kennedy and Johnson, the Vietnam War, and other historical events unfold from the perspective of an Alabama man.",
        "poster_path": "https://images.unsplash.com/photo-1594908900066-3f47337549d8?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1574267432644-f65b8e70c5c0?w=1200",
        "release_date": "1994-07-06",
        "vote_average": 8.8,
        "popularity": 87.2,
        "runtime": 142,
        "genres": [{"id": 18, "name": "Drama"}, {"id": 10749, "name": "Romance"}],
        "tagline": "Life is like a box of chocolates."
    },
    {
        "id": 6,
        "title": "Inception",
        "overview": "A thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea.",
        "poster_path": "https://images.unsplash.com/photo-1518676590629-3dcbd9c5a5c9?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1635805737707-575885ab0b12?w=1200",
        "release_date": "2010-07-16",
        "vote_average": 8.8,
        "popularity": 91.5,
        "runtime": 148,
        "genres": [{"id": 28, "name": "Action"}, {"id": 878, "name": "Sci-Fi"}, {"id": 53, "name": "Thriller"}],
        "tagline": "Your mind is the scene of the crime."
    },
    {
        "id": 7,
        "title": "The Matrix",
        "overview": "A computer hacker learns about the true nature of his reality and his role in the war against its controllers.",
        "poster_path": "https://images.unsplash.com/photo-1606706681976-d5818698c01c?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1595769816263-9b910be24d5f?w=1200",
        "release_date": "1999-03-31",
        "vote_average": 8.7,
        "popularity": 88.9,
        "runtime": 136,
        "genres": [{"id": 28, "name": "Action"}, {"id": 878, "name": "Sci-Fi"}],
        "tagline": "The fight for the future begins."
    },
    {
        "id": 8,
        "title": "Interstellar",
        "overview": "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        "poster_path": "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=400",
        "backdrop_path": "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1200",
        "release_date": "2014-11-07",
        "vote_average": 8.6,
        "popularity": 86.4,
        "runtime": 169,
        "genres": [{"id": 12, "name": "Adventure"}, {"id": 18, "name": "Drama"}, {"id": 878, "name": "Sci-Fi"}],
        "tagline": "Mankind was born on Earth. It was never meant to die here."
    }
]


# Add your routes to the router
@api_router.get("/")
async def root():
    return {"message": "Streaming Dashboard API"}


@api_router.get("/movies/popular")
async def get_popular_movies():
    """Get popular movies (mock data for demo)"""
    return {
        "page": 1,
        "results": MOCK_MOVIES,
        "total_pages": 1,
        "total_results": len(MOCK_MOVIES)
    }


@api_router.get("/movies/trending")
async def get_trending_movies():
    """Get trending movies (mock data)"""
    return {
        "page": 1,
        "results": MOCK_MOVIES[:4],
        "total_pages": 1,
        "total_results": 4
    }


@api_router.get("/movies/top-rated")
async def get_top_rated_movies():
    """Get top rated movies (mock data)"""
    sorted_movies = sorted(MOCK_MOVIES, key=lambda x: x['vote_average'], reverse=True)
    return {
        "page": 1,
        "results": sorted_movies[:5],
        "total_pages": 1,
        "total_results": 5
    }


@api_router.get("/movies/{movie_id}", response_model=MovieDetail)
async def get_movie_details(movie_id: int):
    """Get movie details by ID"""
    movie = next((m for m in MOCK_MOVIES if m['id'] == movie_id), None)
    if not movie:
        raise HTTPException(status_code=404, detail="Movie not found")
    return movie


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)
    
    doc = status_obj.model_dump()
    doc['timestamp'] = doc['timestamp'].isoformat()
    
    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    
    for check in status_checks:
        if isinstance(check['timestamp'], str):
            check['timestamp'] = datetime.fromisoformat(check['timestamp'])
    
    return status_checks


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()