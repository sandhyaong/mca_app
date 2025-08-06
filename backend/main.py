import os
import re
from fastapi import FastAPI, HTTPException,UploadFile,File,Form,Depends,Header,Body,Query,Request # type: ignore
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.middleware.cors import CORSMiddleware # type: ignore
from pydantic import BaseModel,EmailStr,HttpUrl# type: ignore
from sqlalchemy import create_engine, text, Column, Integer, String, Date, Text, TIMESTAMP, ForeignKey,Boolean # type: ignore
from sqlalchemy.orm import sessionmaker,Session,relationship # type: ignore
from sqlalchemy.ext.declarative import declarative_base  # Add this import
from sqlalchemy.sql import func,text
from sqlalchemy.exc import SQLAlchemyError
from sqlalchemy.ext.declarative import declarative_base  # type: ignore # Add this import
from dotenv import load_dotenv # type: ignore
import requests # type: ignore
import json
from bs4 import BeautifulSoup # type: ignore
import time
from datetime import datetime,date,timedelta
from typing import List, Optional
from passlib.context import CryptContext # type: ignore
from langchain.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI
import asyncio
import httpx
import string
import random
import bcrypt # type: ignore
from httpx import RequestError
import boto3
from botocore.exceptions import ClientError
import shutil
from pathlib import Path
from sqlalchemy.dialects.postgresql import JSONB  # Add this import
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
import base64
import mimetypes
from email.mime.multipart import MIMEMultipart
from email.mime.text import MIMEText
from email.mime.image import MIMEImage
import uuid
import pytz
import tweepy
import logging
import re
import html
from cryptography.fernet import Fernet
from sqlalchemy.sql import desc

import sys
import logging
import traceback
from http.client import responses  # For status text
import io


from starlette.exceptions import HTTPException
from starlette.middleware.base import BaseHTTPMiddleware


# Load environment variables
load_dotenv()

# Database Config
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_HOST = os.getenv("DB_HOST")
DB_NAME = os.getenv("DB_NAME")
DB_PORT = os.getenv("DB_PORT")

DATABASE_URL = f"postgresql://{DB_USER}:{DB_PASSWORD}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

# AWS_ACCESS_KEY_ID = os.getenv("AWS_ACCESS_KEY_ID")
# AWS_SECRET_ACCESS_KEY = os.getenv("AWS_SECRET_ACCESS_KEY")
# AWS_REGION = os.getenv("AWS_REGION")
# SENDER_EMAIL = os.getenv("SENDER_EMAIL")

# Create database engine and session
engine = create_engine(DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

BASE_DIR = Path(__file__).parent

# Define image directories relative to the base directory
POST_IMG_DIR = BASE_DIR / "assets/img/post_img"
PROFILE_IMG_DIR = BASE_DIR / "assets/img/profile_img"# Ensure image directory exists
IMAGE_DIR = BASE_DIR / "assets/img/template_img"
IMAGE_DOC = BASE_DIR / "assets/img/post_document"


POST_DOCUMENT_DIR = BASE_DIR / "assets/img/post_document"

# Ensure directories exist
POST_IMG_DIR.mkdir(parents=True, exist_ok=True)
PROFILE_IMG_DIR.mkdir(parents=True, exist_ok=True)
IMAGE_DIR.mkdir(parents=True, exist_ok=True)
IMAGE_DOC.mkdir(parents=True, exist_ok=True)

POST_DOCUMENT_DIR.mkdir(parents=True, exist_ok=True)


# Allowed file extensions
ALLOWED_EXTENSIONS = {"jpg", "jpeg", "png"}

ALLOWED_EXTENSION = {"pdf", "doc", "docx", "xls", "xlsx", "txt"}



app = FastAPI()


app.mount("/post_img", StaticFiles(directory=POST_IMG_DIR), name="post_img")
app.mount("/profile_img", StaticFiles(directory=PROFILE_IMG_DIR), name="profile_img")
app.mount("/template_img", StaticFiles(directory=IMAGE_DIR), name="template_img")

app.mount("/post_document", StaticFiles(directory=IMAGE_DOC), name="post_document")


app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change "*" to frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Global variables dictionary
GLOBAL_VARS = {}


# Function to load credentials, decrypt and store them globally
def load_api_credentials(db: Session):
    global GLOBAL_VARS
    credentials = db.query(APICred).all()

    for cred in credentials:
        try:
            decrypted_value = decrypt_value(cred.param_value)
            GLOBAL_VARS[cred.parameter.upper()] = decrypted_value
        except Exception as e:
            print(f"Error decrypting {cred.parameter}: {e}")


@app.on_event("startup")
def startup_event():
    db = SessionLocal()
    load_api_credentials(db)

    global GLOBAL_VARS

    # Assigning specific variables
    global INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, PAGE_ID, FACBOOK_ACCESS_TOKEN, OPEN_AI_ACCESS_TOKEN, LINKEDIN_ACCESS_TOKEN, LINKEDIN_PAGE_ID, SENDER_EMAIL, ORGANIZATION_URN, ses_client, headers, client, api, openai_api_key, api_key, llm, link_headers
    # facebook access token page id
    PAGE_ID = "111375685391528"
    FACBOOK_ACCESS_TOKEN = "EAAPiTc8opQMBO4lQRE2Kh3Ye726rMZCjcgwvCAMxizudeBiAq65uNBaZCVZCnOe1zjZBX9c69ZCoc7BNHTZCQB0U2n5zuW2OK0prytc1IZC1JQRwm5YtWrmUJOaDnXbOr1AcXN2L1Da1n54u4hxyxwmIT02Hs2T9SzhMHzYeZAQSmyUOIvNlIXrERBND2rTSb4IZD"

    INSTAGRAM_BUSINESS_ID = "17841461213246133"
    INSTAGRAM_ACCESS_TOKEN = "EAAPiTc8opQMBOz4IAffXMz399AIwc9is8wq4dAfKIRNJX6znIAsIjkvclt9uQIoLjzMNnuSLJjHOL4fJVX9ccN1sXw6Ayri1bMIkn4ON1LV8Yb7AuqBZCEHdT9rMyikiWpkYyflgtIx5A6WbJZBeBMwQnAv5hiZCcV6ZAA6746uDWVVZCDHD2ZB2zX"

    OPEN_AI_ACCESS_TOKEN = GLOBAL_VARS.get("OPEN_AI_ACCESS_TOKEN", "")

    LINKEDIN_ACCESS_TOKEN = "AQXSnioO4MMdaN4wbb4PceTSeP9_jTkWk_5MBgX9rlg1BH5Cj973oZ0U16nlxz1sog6gWO-ZZ4tO0cxO0wIjS2tei4NzX9ZAFBEvvEUp_e8LgN1znZojWxq1xa1excnGUJCk8YA92PZy-lGoBFFBAlmgMpdggt1SigplTNUXeMlsdrAzwSEg6Sa-7g8E6j6euoC-UJKht5GTX-JjJnJyZ4MA7HrXaO4aFHNjwl4CmlbgO9xkSID4Rlk9vv28gVnuzmEDi3kh4FGY2NCbt1ppv9__-0Nju-Vsav4RpD4YN2ehVJwo1wQjlkAg9YwtvqxuC6zJ4kwl6BxLj5_Yzm5lk9h6R7ajdA"
    LINKEDIN_PAGE_ID = "103337983"
    ORGANIZATION_URN = f"urn:li:organization:{LINKEDIN_PAGE_ID}"
    link_headers = {
        "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
        "X-Restli-Protocol-Version": "2.0.0",
        "Content-Type": "application/json"
    }
    # twitter
    # CONSUMER_KEY = GLOBAL_VARS.get("TWITTER_CUSTOMER_KEY", "")
    # CONSUMER_SECRET = GLOBAL_VARS.get("TWITTER_CUSTOMER_SECRET", "")
    # TWITTER_ACCESS_TOKEN =GLOBAL_VARS.get("TWITTER_ACCESS_TOKEN", "")
    # ACCESS_SECRET = GLOBAL_VARS.get("TWITTER_ACCESS_SECRET", "")
    # ✅ Authenticate with Twitter API
    CONSUMER_KEY ="Uh3pkvoPcIZklwHGWhoh3TNof"
    CONSUMER_SECRET ="o5Ebvbha69LQCm8J6FcaJmlSjioxPtrwuJq7PfNuSliYGqo1p3"
    TWITTER_ACCESS_TOKEN ="1529746719600173057-oUHqjfItINZSG6hDpCyAXWtnYAfkSf"
    ACCESS_SECRET="8pZn1ad7m8MECJhVS7QYXngZIXYIinQn8rEegBBCFyUd0"
    auth = tweepy.OAuthHandler(CONSUMER_KEY, CONSUMER_SECRET)
    auth.set_access_token(TWITTER_ACCESS_TOKEN, ACCESS_SECRET)
    api = tweepy.API(auth, wait_on_rate_limit=True)

    client = tweepy.Client(
        consumer_key=CONSUMER_KEY,
        consumer_secret=CONSUMER_SECRET,
        access_token=TWITTER_ACCESS_TOKEN,
        access_token_secret=ACCESS_SECRET
    )

    # aws
    AWS_ACCESS_KEY_ID = GLOBAL_VARS.get("AWS_ACCESS_KEY_ID", "")
    AWS_SECRET_ACCESS_KEY = GLOBAL_VARS.get("AWS_SECRET_ACCESS_KEY", "")
    SENDER_EMAIL = GLOBAL_VARS.get("SENDER_EMAIL", "")
    AWS_REGION = GLOBAL_VARS.get("AWS_REGION", "")

    ses_client = boto3.client(
        "ses",
        aws_access_key_id=AWS_ACCESS_KEY_ID,
        aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
        region_name=AWS_REGION
    )

    # LinkedIn API Credentials
    ACCESS_TOKEN = "AQXSnioO4MMdaN4wbb4PceTSeP9_jTkWk_5MBgX9rlg1BH5Cj973oZ0U16nlxz1sog6gWO-ZZ4tO0cxO0wIjS2tei4NzX9ZAFBEvvEUp_e8LgN1znZojWxq1xa1excnGUJCk8YA92PZy-lGoBFFBAlmgMpdggt1SigplTNUXeMlsdrAzwSEg6Sa-7g8E6j6euoC-UJKht5GTX-JjJnJyZ4MA7HrXaO4aFHNjwl4CmlbgO9xkSID4Rlk9vv28gVnuzmEDi3kh4FGY2NCbt1ppv9__-0Nju-Vsav4RpD4YN2ehVJwo1wQjlkAg9YwtvqxuC6zJ4kwl6BxLj5_Yzm5lk9h6R7ajdA"

    headers = {
        "Authorization": f"Bearer {ACCESS_TOKEN}",
        "Content-Type": "application/json",
        "X-Restli-Protocol-Version": "2.0.0"
    }

    # OpenAi
    openai_api_key = GLOBAL_VARS.get("OPENAI_ACCESS_TOKEN", "")

    api_key = GLOBAL_VARS.get("OPENAI_ACCESS_TOKEN", "")
    llm = ChatOpenAI(api_key=api_key)



    #print("Credentials loaded successfully!")
    # print("GLOBAL_VARS Content:", GLOBAL_VARS)
    # print("🔍 LINKEDIN_ACCESS_TOKEN:", LINKEDIN_ACCESS_TOKEN)

     # Check if LINKEDIN_ACCESS_TOKEN is empty
    # if not LINKEDIN_ACCESS_TOKEN:
    #     print("⚠ Warning: LINKEDIN_ACCESS_TOKEN is empty! Check database entry.")



@app.get("/")
def read_root():
    return {"message": "Hello, FastAPI"}


@app.get("/get_aus_users")
def get_aus_users(current_userid: int, db: Session = Depends(get_db)):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Allowed roles
        allowed_roles = {"admin", "manager"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Fetch all Australian users
        query = text("SELECT * FROM aus_users")
        result = db.execute(query)
        users = result.fetchall()

        return {"users": [dict(row._mapping) for row in users]}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/get_posts")
def get_posts(
   current_userid: int, db: Session = Depends(get_db),
):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Allowed roles
        allowed_roles = {"admin", "manager", "user", "guest"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Fetch posts
        query = text("SELECT * FROM posts")
        result = db.execute(query)
        posts = result.fetchall()

        return {"posts": [dict(row._mapping) for row in posts]}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/news")
def fetch_news(page: int = 1, row_limit: int = 20, year: str = "2024"):
    URL = "https://immi.homeaffairs.gov.au/_layouts/15/api/Data.aspx/GetNews"

    HEADERS = {
    "Content-Type": "application/json;odata=verbose",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/133.0.0.0 Safari/537.36",
    "X-Requested-With": "XMLHttpRequest"
        }
    payload = {
        "siteUrl": "https://www.homeaffairs.gov.au",
        "webUrl": "/News-subsite",
        "filter": {
            "Categories": [],
            "PageNumber": page,
            "RowLimit": row_limit,
            "ShowCurrentSiteOnly": False,
            "CurrentSite": "Immi",
            "Month": "All",
            "Year": year
        }
    }

    response = requests.post(URL, json=payload, headers=HEADERS)

    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail="Failed to fetch news")

    try:
        data = response.json()

        if not data.get("d", {}).get("success", False):
            return {"message": "No articles found"}

        articles = data["d"].get("data", [])
        news_list = []

        for article in articles:
            content_html = article.get("Content", "No Content")  # Now a string, not a tuple
            soup = BeautifulSoup(content_html, "html.parser")

            # Extract text content
            clean_text = soup.get_text(separator="\n", strip=True)
            news_list.append({
                "id": article.get("Id", "Unknown"),
                "title": article.get("Title", "No Title"),
                "date": article.get("Date", "Unknown"),
                "content": clean_text,
                "summary": article.get("Summary", "No Summary"),
                "image_url": f"https://www.homeaffairs.gov.au/{article.get('ImageUrl', 'No ImageUrl')}",
                "category": article.get("Category", "No Category"),
                "source": article.get("Source", "No Source"),
                "article_url": f"https://www.homeaffairs.gov.au/news-media/archive/article?itemId={article.get('Id', '')}"
            })

        return {"page": page, "articles": news_list}

    except json.JSONDecodeError:
        raise HTTPException(status_code=500, detail="Error decoding JSON response")

class Parameter(BaseModel):
    paraid: int
    param_type: str
    param_value: str

    class Config:
        from_attributes = True

@app.get("/get_parameters", response_model=List[Parameter])
def get_parameters(
   current_userid: int, db: Session = Depends(get_db)
):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Allowed roles
        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Fetch parameters
        query = text("SELECT * FROM parameter")
        result = db.execute(query)
        parameters = result.fetchall()

        return [dict(row._mapping) for row in parameters]

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_aus_users_by_id/{user_id}")
def get_aus_users_by_id(user_id: int, current_userid: int, db: Session = Depends(get_db)):
    try:
        # Fetch details of the requesting user
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Allowed roles
        allowed_roles = {"admin", "manager", "user", "guest"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Fetch the requested user details
        query = text("SELECT * FROM aus_users WHERE user_id = :user_id")
        result = db.execute(query, {"user_id": user_id})
        requested_user = result.fetchone()

        if requested_user:
            return {"user": dict(requested_user._mapping)}
        else:
            raise HTTPException(status_code=404, detail="User not found")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

class Article(BaseModel):
    title: str
    link: str
    image: Optional[str] = None
    content: str
    date: str
    summary: str

BASE_URL = "https://www.sbs.com.au/news/collection/immigration-articles?page="
HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:91.0) Gecko/20100101 Firefox/91.0",
    "Accept-Language": "en-US,en;q=0.5",
    "Referer": "https://www.sbs.com.au/",
}

# ✅ 1. Asynchronously fetch articles list
async def fetch_articles(page: int):
    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.get(f"{BASE_URL}{page}", headers=HEADERS)

    if response.status_code != 200:
        return []  # Return an empty list if the request fails

    soup = BeautifulSoup(response.text, "html.parser")
    all_articles = set()

    articles = soup.find_all("a", href=True)
    for article in articles:
        link = article["href"]
        if "/news/article/" in link:
            full_link = f"https://www.sbs.com.au{link}"
            all_articles.add(full_link)  # Use a set to ensure uniqueness

    return list(all_articles)  # Return unique links from this page only



# ✅ 2. Extract Article Data
def extract_article_data(html_content, article_url):
    soup = BeautifulSoup(html_content, "html.parser")

    title = soup.find("h1").get_text(strip=True) if soup.find("h1") else "No Title Found"

    content_div = soup.find("div", {"id": "article-body"})
    clean_text = content_div.get_text(separator="\n", strip=True) if content_div else "⚠ Content extraction failed."

    hero_image = None
    hero_media_div = soup.find("div", {"data-testid": "hero-media"})
    if hero_media_div:
        img_tag = hero_media_div.find("img")
        if img_tag and "src" in img_tag.attrs:
            hero_image = img_tag["src"]

    published_date = "⚠ No published date found"
    date_tags = soup.find_all(attrs={"data-testid": "publishedDate"})
    for tag in date_tags:
        date_text = tag.get_text(strip=True)
        if "Published" in date_text:
            published_date = date_text.replace("Published ", "")
            break

    summary = "⚠ No summary found"
    summary_tag = soup.find("h2", {"data-testid": "article-description"})
    if summary_tag:
        summary = summary_tag.get_text(strip=True)

    return {
        "title": title,
        "link": article_url,
        "image": hero_image or "",
        "content": clean_text,
        "summary": summary,
        "date": published_date,
    }


# ✅ 3. Fetch Article Content with Retry
def fetch_article_content(article_url: str, retries=3, delay=2):
    for attempt in range(retries):
        try:
            response = httpx.get(article_url, headers=HEADERS, timeout=10)
            if response.status_code == 200:
                return extract_article_data(response.text, article_url)
        except RequestError:
            print(f"⚠ Request failed: {article_url} (attempt {attempt+1})")

        time.sleep(delay)  # Wait before retrying

    return None  # Return None if all retries fail


# ✅ 4. FastAPI Endpoint with Async Scraping
@app.get("/immigration-articles", response_model=List[Article])
async def get_immigration_articles(page: int = 1):
    articles = await fetch_articles(page)  # Fetch only one specific page

    if not articles:
        raise HTTPException(status_code=404, detail=f"No articles found on page {page}")

    tasks = [asyncio.to_thread(fetch_article_content, link) for link in articles]
    article_data = await asyncio.gather(*tasks)

    return [article for article in article_data if article]  # Remove failed extractions



class Log(Base):
    __tablename__ = "logs"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    date = Column(TIMESTAMP, default=datetime.utcnow)
    log_details = Column(Text, nullable=True)
    post_id = Column(Integer, ForeignKey("posts.postid"), nullable=True)
    event_id = Column(Integer, nullable=True)
    user_id = Column(Integer, nullable=True)
    user_email = Column(String(100), nullable=True)
    user_name = Column(String(100), nullable=True)
    user_role = Column(String(50), nullable=True)
    user_action = Column(String(100), nullable=True)
    current_userid = Column(Integer, nullable=True)  # New column
    para_id = Column(Integer, nullable=True)   # New column
    template_id = Column(Integer, nullable=True)   # New column
    template_posts_id = Column(Integer, nullable=True)  #new column
    api_cred = Column(String(255), nullable=True)   #new column

class Post(Base):
    __tablename__ = "posts"

    postid = Column(Integer, primary_key=True, index=True, autoincrement=True)
    post_schedule_date_time = Column(TIMESTAMP, nullable=True)
    post_posted_date_time = Column(TIMESTAMP, nullable=True)
    post_img_url = Column(Text, nullable=True)
    post_goal = Column(Text, nullable=False)
    posting_platform = Column(String(100), nullable=False)
    tonality = Column(String(255), nullable=True)
    target_audience = Column(Text, nullable=True)
    post_content = Column(Text, nullable=False)
    post_status = Column(String(50), nullable=False)
    newsid = Column(Integer, nullable=True)
    generated_hashtags = Column(Text, nullable=True)
    posted_by = Column(String(100), nullable=True)
    schedule_by = Column(String(100), nullable=True)

    # New fields
    post_title = Column(String(255), nullable=True)  # New title field
    post_source = Column(String(255), nullable=True)  # New source field
    post_instructions = Column(Text, nullable=True)  # New instructions field
    time_zone = Column(String(255), nullable=True)  # New time_zone field
    eventid = Column(Integer, nullable=True)   # New eventid field
    posted = Column(Boolean, default=False)    # New posted field
    chatgpt_model = Column(String(255), nullable=True)    #New chatgpt_model field
    image_url = Column(Text, nullable=True)
    posting_for = Column(Text, nullable=True)
    # Facebook fields
    facebook_image_url = Column(Text, nullable=True)
    facebook_image_upload = Column(Text, nullable=True)
    facebook_video_url = Column(Text, nullable=True)

    # Instagram fields
    insta_image_url = Column(Text, nullable=True)
    insta_image_upload = Column(Text, nullable=True)
    insta_video_url = Column(Text, nullable=True)

    # LinkedIn fields
    linkedin_image_url = Column(Text, nullable=True)
    linkedin_image_upload = Column(Text, nullable=True)
    linkedin_video_url = Column(Text, nullable=True)
    linkedin_docs = Column(Text, nullable=True)

    # Twitter fields
    twitter_image_url = Column(Text, nullable=True)
    twitter_image_upload = Column(Text, nullable=True)
    twitter_video_url = Column(Text, nullable=True)

    # Platform content fields
    facebook_content = Column(Text, nullable=True)
    twitter_content = Column(Text, nullable=True)
    insta_content = Column(Text, nullable=True)
    linkedin_content = Column(Text, nullable=True)
    api_group_ids = Column(Text, nullable=True)
   


# Pydantic Schema for Request Validation
class PostCreate(BaseModel):
    post_schedule_date_time: Optional[datetime] = None
    post_posted_date_time: Optional[datetime] = None
    post_img_url: Optional[str] = None
    post_goal: str
    posting_platform: str
    tonality: Optional[str] = None
    target_audience: Optional[str] = None
    post_content: str
    post_status: str
    newsid: Optional[int] = None
    generated_hashtags: Optional[str] = None
    posted_by: Optional[str] = None
    schedule_by: Optional[str] = None

    # New fields in the Pydantic schema
    post_title: Optional[str] = None  # New title field
    post_source: Optional[str] = None  # New source field
    post_instructions: Optional[str] = None  # New instructions field
    time_zone: Optional[str] = None  # New time_zone field
    eventid: Optional[int] = None
    chatgpt_model: Optional[str] = None  # New chatgpt_model field
    image_url: Optional[str] = None  # ✅ New field added here
    posting_for: Optional[str] = None

    # Facebook
    facebook_image_url: Optional[str] = None
    facebook_image_upload: Optional[str] = None
    facebook_video_url: Optional[str] = None

    # Instagram
    insta_image_url: Optional[str] = None
    insta_image_upload: Optional[str] = None
    insta_video_url: Optional[str] = None

    # LinkedIn
    linkedin_image_url: Optional[str] = None
    linkedin_image_upload: Optional[str] = None
    linkedin_video_url: Optional[str] = None
    linkedin_docs: Optional[str] = None

    # Twitter
    twitter_image_url: Optional[str] = None
    twitter_image_upload: Optional[str] = None
    twitter_video_url: Optional[str] = None

    # Platform content fields
    facebook_content: Optional[str] = None
    twitter_content: Optional[str] = None
    insta_content: Optional[str] = None
    linkedin_content: Optional[str] = None
    api_group_ids: Optional[str] = None

    class Config:
        from_attributes = True


# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()



@app.post("/add_post", response_model=PostCreate)
def add_post(
    post: PostCreate,
    current_userid: int,  # The user performing the action
    db: Session = Depends(get_db)
):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Check if user role is allowed to add posts
        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Create new post
        post_data = post.dict()
        post_data["post_posted_date_time"] = datetime.utcnow()  # Set current UTC time
        new_post = Post(**post_data)
        db.add(new_post)
        db.commit()
        db.refresh(new_post)

        # If eventid is provided, update the events table
        if new_post.eventid:
            event = db.query(Event).filter(Event.id == new_post.eventid).first()
            if event:
                event.post_generated = f"{event.post_generated}, {new_post.postid}" if event.post_generated else str(new_post.postid)
                db.commit()  # Commit the update to the events table

        # Log the action
        log_entry = Log(
            log_details=f"{user.name} has added a new post '{new_post.post_title}'.",
            post_id=new_post.postid,
            user_email=user.email,
            user_name=user.name,
            user_role=user.role,
            user_action="Post Added",
            current_userid=user.user_id
        )
        db.add(log_entry)
        db.commit()

        return new_post

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error adding post: {str(e)}")

@app.put("/update_post_by_id/{postid}", response_model=PostCreate)
def update_post_by_id(
    postid: int,
    post: PostCreate,
    current_userid: int,  # Comes from front end
    db: Session = Depends(get_db)
):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Check if user has permission to update the post
        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Check if post exists
        existing_post = db.query(Post).filter(Post.postid == postid).first()
        if not existing_post:
            raise HTTPException(status_code=404, detail="Post not found")

        old_title = getattr(existing_post, "post_title", "Untitled Post")

        # Update post fields dynamically
        for key, value in post.dict(exclude_unset=True).items():
            setattr(existing_post, key, value)

        db.commit()
        db.refresh(existing_post)

        # Log the update action
        log_entry = Log(
            date=datetime.utcnow(),
            log_details=f"{user.name} has updated post '{existing_post.post_title}'.",
            post_id=postid,
            user_email=user.email,  # Fetched from aus_users table
            user_name=user.name,  # Fetched from aus_users table
            user_role=user.role,  # Fetched from aus_users table
            user_action="Post Updated",
            current_userid=user.user_id  # Automatically set from aus_users table
        )

        db.add(log_entry)
        db.commit()

        return existing_post

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error updating post: {str(e)}")


class ausUser(Base):
    __tablename__ = "aus_users"
    user_id = Column(Integer, primary_key=True, index=True)
    email = Column(String(255), unique=True, nullable=False)
    name = Column(String(255), nullable=False)
    role = Column(String(100), nullable=False)
    user_type = Column(String(100), nullable=False)
    accesses = Column(String(255), nullable=False)
    password_hash = Column(Text, nullable=False)
    date_created = Column(TIMESTAMP, server_default=func.current_timestamp())
    date_last_updated = Column(TIMESTAMP, server_default=func.current_timestamp(), onupdate=func.current_timestamp())
    manager_id = Column(Integer, ForeignKey("aus_users.user_id"), nullable=True)
    profile_img = Column(String(500), nullable=True)  # Newly added column

Base.metadata.create_all(bind=engine)

class UserCreate(BaseModel):
    name: str
    email: EmailStr
    role: str

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def generate_password(length=10):
    chars = string.ascii_letters + string.digits
    return ''.join(random.choice(chars) for _ in range(length))

def hash_password(password: str) -> str:
    salt = bcrypt.gensalt()
    return bcrypt.hashpw(password.encode('utf-8'), salt).decode('utf-8')
# Initialize the boto3 SES client
# ses_client = boto3.client(
#     "ses",
#     aws_access_key_id=AWS_ACCESS_KEY_ID,
#     aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
#     region_name=AWS_REGION
# )

def send_email(recipient_email: str, subject: str, body: str):
    try:
        # Construct email with inline image
        msg = MIMEMultipart()
        msg["From"] = SENDER_EMAIL
        msg["To"] = recipient_email
        msg["Subject"] = subject

        # Attach HTML body
        msg.attach(MIMEText(body, "html"))

        # Attach the logo image
        logo_path = "assets/img/aussizzlogo.png"  # Ensure correct path
        with open(logo_path, "rb") as img_file:
            img_part = MIMEImage(img_file.read(), _subtype="png")
            img_part.add_header("Content-ID", "<aussizzlogo>")  # Must match HTML reference
            img_part.add_header("Content-Disposition", "inline", filename="aussizzlogo.png")
            msg.attach(img_part)

        # Send the email via AWS SES
        response = ses_client.send_raw_email(
            Source=SENDER_EMAIL,
            Destinations=[recipient_email],
            RawMessage={"Data": msg.as_string()},
        )

        return response

    except ClientError as e:
        print(f"Error sending email: {e}")
        return None

# Modified add_aus_user function to send an email after creating a user
@app.post("/add_aus_users")
def add_aus_user(
    user: UserCreate,
    current_userid: int,  # Comes from the front end
    db: Session = Depends(get_db)
):
    try:
        # Fetch the current logged-in user's details from aus_users table
        current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not current_user:
            raise HTTPException(status_code=404, detail="Current user not found")

        # Check if the current user has the necessary role
        allowed_roles = ["admin", "manager"]
        if current_user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied: Contact Manager")

        # Determine user type and permissions
        user_type = user.role
        accesses = "read,write" if user_type.lower() in ["admin", "manager", "user"] else "read"

        # Generate password
        raw_password = generate_password()
        hashed_password = hash_password(raw_password)

        # Create new user record
        new_user = ausUser(
            email=user.email,
            name=user.name,
            role=user.role.lower(),
            user_type=user_type.lower(),
            accesses=accesses,
            password_hash=hashed_password,
            profile_img=None  # Default profile image is NULL
        )

        db.add(new_user)
        db.commit()
        db.refresh(new_user)

        # Create log entry
        log_details = f"{current_user.name} has added new user {new_user.name}."

        new_log = Log(
            user_id=new_user.user_id,
            user_email=current_user.email,  # Fetched from aus_users table
            user_name=current_user.name,  # Fetched from aus_users table
            user_role=current_user.role,  # Fetched from aus_users table
            user_action="New user added",
            current_userid=current_user.user_id,  # Automatically set from aus_users table
            log_details=log_details
        )

        db.add(new_log)
        db.commit()

        # Prepare and send email notification to the new user
        email_subject = "Your Account Has Been Created"
        email_body = f"""
<!DOCTYPE html>
<html>
<head>
    <title>Account Created</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f3f3f3; padding: 20px;">
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 20px; border-radius: 8px; text-align: center;">
        <div style="background-color: #222F3A; padding: 20px; border-top-left-radius: 8px; border-top-right-radius: 8px; text-align: center;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    <td align="center">
                        <img src="cid:aussizzlogo" alt="Aussizz Marketing" style="height: 40px; vertical-align: middle;">
                        <span style="color: #ffffff; font-size: 24px; font-weight: bold; vertical-align: middle; margin-left: 10px;">Aussizz Marketing</span>
                    </td>
                </tr>
            </table>
        </div>
        <div style="padding: 20px; text-align: left; color: #000000;">
            <h2 style="color: #000000;">Your Account Has Been Created</h2>
            <p style="color: #000000;">Hello <strong>{user.name}</strong>,</p>
            <p style="color: #000000;">Your account has been successfully created in our system. Here are your login credentials:</p>
            <p style="color: #000000;"><strong>Username:</strong> <a href="mailto:{user.email}">{user.email}</a></p>
            <p><strong>Password:</strong> <span style="background-color: #f3f3f3; padding: 10px; border-radius: 5px; font-weight: bold;">{raw_password}</span></p>
            <p>Please keep your credentials secure.</p>
        </div>
        <div style="padding: 20px; font-size: 14px; color: #000000;">
            <p>Regards,</p>
            <p style="color: #000000;"><strong>Aussizz Marketing Team</strong></p>
        </div>
    </div>
</body>
</html>
        """

        # Send the email
        email_response = send_email(user.email, email_subject, email_body)

        if email_response:
            return {"msg": "User added successfully and email sent", "generated_password": raw_password}
        else:
            return {"msg": "User added successfully, but there was an error sending the email", "generated_password": raw_password}

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error adding user: {str(e)}")



def determine_accesses(user_type: str) -> str:
    return "read,write" if user_type.lower() in ["admin", "manager", "user"] else "read"

# Pydantic model for request
class LoginRequest(BaseModel):
    username: str
    password: str

class UserResponse(BaseModel):
    id: int
    name: str
    email: str
    role: str

@app.post("/auth/login", response_model=UserResponse)
def login(request: LoginRequest, db: Session = Depends(get_db)):
    # Query the user based on the email (username)
    user = db.query(ausUser).filter(ausUser.email == request.username).first()

    # Allowed roles
    allowed_roles = {"admin", "manager", "user", "guest"}

    # Check if user exists and if the password matches
    if user and bcrypt.checkpw(request.password.encode('utf-8'), user.password_hash.encode('utf-8')):
        # Role validation
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

        # Log user login details
        log_entry = Log(
            date=datetime.utcnow(),
            log_details=f"{user.name} has logged in",
            current_userid=user.user_id,
            user_email=user.email,
            user_name=user.name,
            user_role=user.role,
            user_action="User Logged In"
        )
        db.add(log_entry)
        db.commit()

        # Return user details if login is successful
        return UserResponse(
            id=user.user_id,
            name=user.name,
            email=user.email,
            role=user.role
        )

    # If login fails, raise HTTPException with a 401 status code
    raise HTTPException(status_code=401, detail="Invalid credentials")


@app.put("/update_aus_users_by_id/{user_id}")
def update_aus_user(
    user_id: int,
    user: UserCreate,
    current_userid: int,  # Comes from the front-end
    db: Session = Depends(get_db)
):
    # Fetch the user to be updated from the database
    db_user = db.query(ausUser).filter(ausUser.user_id == user_id).first()
    if not db_user:
        raise HTTPException(status_code=404, detail="User not found")

    # Fetch the current logged-in user's details
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Allowed roles
    allowed_roles = {"admin", "manager", "user", "guest"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Check if the new email is already taken by another user
    existing_user = db.query(ausUser).filter(ausUser.email == user.email, ausUser.user_id != user_id).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Email is already taken")

    # Store old user data for logging
    old_name = db_user.name
    old_email = db_user.email
    old_role = db_user.role

    # Update user details
    db_user.name = user.name
    db_user.email = user.email
    db_user.role = user.role
    db_user.user_type = user.role
    db_user.accesses = determine_accesses(user.role)
    db_user.date_last_updated = func.current_timestamp()

    try:
        db.commit()
        db.refresh(db_user)

        # Create log entry for the user update
        log_details = f"{current_user.name} has updated user {db_user.name}."

        log_entry = Log(
            user_id=user_id,  # Target user being updated
            user_email=current_user.email,  # Current user's email
            user_name=current_user.name,  # Current user's name
            user_role=current_user.role,  # Current user's role
            user_action="aus_users updated",
            current_userid=current_userid,  # Current user's ID (used for logging)
            log_details=log_details
        )

        db.add(log_entry)
        db.commit()

        return {"msg": "User updated successfully"}

    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/get_event_by_id/{event_id}")
def get_event_by_id(
    event_id: int ,
    current_userid: int,  # Passed from the frontend
    db: Session = Depends(get_db)
):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Allowed roles
        allowed_roles = {"admin", "manager", "user", "guest"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Fetch event by ID
        query = text("SELECT * FROM events WHERE id = :event_id")
        result = db.execute(query, {"event_id": event_id})
        event = result.fetchone()

        if event:
            return {"event": dict(event._mapping)}
        else:
            raise HTTPException(status_code=404, detail="Event not found")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))
class Event(Base):
    __tablename__ = "events"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(255), nullable=True)
    description = Column(Text, nullable=True)
    date = Column(Date, nullable=True)
    post_generated = Column(Integer, nullable=True)


# Create tables in the database (if they do not exist)
Base.metadata.create_all(bind=engine)

# Pydantic model for event creation
class EventCreate(BaseModel):
    title: str
    description: Optional[str] = None
    date: str  # The date should be in string format, e.g., "YYYY-MM-DD"

    class Config:
        from_attributes = True

# Dependency to get the database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Utility function to convert string to Date (optional)
def convert_to_date(date_str: str):
    try:
        return datetime.strptime(date_str, "%Y-%m-%d").date()
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid date format. Use 'YYYY-MM-DD'.")

# Endpoint to add a new event
@app.post("/add_event")
async def add_event(
    event: EventCreate,
    current_userid: int,  # Comes from the front-end
    db: Session = Depends(get_db)
):
    try:
        # Fetch the current logged-in user's details using current_userid from the front-end
        current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not current_user:
            raise HTTPException(status_code=404, detail="Current user not found")

        # Check if the user's role is allowed
        allowed_roles = {"admin", "manager", "user"}
        if current_user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied. Contact the manager.")

        # Convert the date string to a date object
        event_date = convert_to_date(event.date)

        # Create a new event instance
        db_event = Event(
            title=event.title,
            description=event.description,
            date=event_date
        )

        # Add event to the database
        db.add(db_event)
        db.commit()
        db.refresh(db_event)

        # Create log entry for the event addition
        log_details = f"{current_user.name} has added a new event '{event.title}'."

        log_entry = Log(
            event_id=db_event.id,
            user_email=current_user.email,        # Fetched from the database
            user_name=current_user.name,          # Fetched from the database
            user_role=current_user.role,          # Fetched from the database
            user_action="Event Added",
            current_userid=current_userid,        # Current user's ID (from front-end)
            log_details=log_details
        )

        db.add(log_entry)
        db.commit()

        return {"msg": "Event added successfully"}

    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

class EventUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    date: Optional[str] = None  # Date in "YYYY-MM-DD" format

    class Config:
        from_attributes = True

@app.put("/update_event_by_id/{event_id}")
def update_event_by_id(
    event_id: int,
    event: EventUpdate,
    current_userid: int,  # Comes from the front-end
    db: Session = Depends(get_db)
):
    # Fetch the event from the database
    db_event = db.query(Event).filter(Event.id == event_id).first()
    if not db_event:
        raise HTTPException(status_code=404, detail="Event not found")

    # Fetch the current logged-in user's details using current_userid from the front-end
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Role-based access control
    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Update fields if provided
    if event.title is not None:
        db_event.title = event.title
    if event.description is not None:
        db_event.description = event.description
    if event.date is not None:
        # Debugging log
        print(f"Received date: {event.date}")

        # Validate and convert the date format
        try:
            db_event.date = convert_to_date(event.date)  # Convert string to date
        except HTTPException as e:
            print(f"Error in date conversion: {str(e)}")  # Log the error
            raise  # Re-raise the error to return response properly

    # Commit changes
    db.commit()
    db.refresh(db_event)

    # Create log entry for the event update
    log_details = f"{current_user.name} has updated an event '{db_event.title}'."

    log_entry = Log(
        event_id=db_event.id,  # Include the event ID
        user_email=current_user.email,  # Fetched from the database
        user_name=current_user.name,    # Fetched from the database
        user_role=current_user.role,    # Fetched from the database
        user_action="Event Updated",
        current_userid=current_userid,  # Current user's ID (from front-end)
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    return {"msg": "Event updated successfully", "event_id": db_event.id}

class GeneratePostRequest(BaseModel):
    goal: str
    audience: str
    tone: str
    platform: str
    source: str
    instructions: str | None = None
    chatgpt_model: str  # New field to receive model name from the frontend

# Default character limits per platform (excluding spaces)
PLATFORM_CHARACTER_LIMITS = {
    "instagram": (150, 250),
    "facebook": (150, 250),
    "twitter": (100, 140),
    "linkedin": (400, 500),
    "youtube": (200, 300),
}

def extract_character_limit(instructions: str | None, default_range: tuple[int, int]) -> tuple[int, int]:
    """Extracts character limit from instructions if explicitly mentioned, otherwise uses defaults."""
    if not instructions:
        return default_range

    # Regex to find character limits (e.g., "500 characters" or "500-600 characters")
    match = re.search(r"(\d{2,4})\s*-\s*(\d{2,4})\s*characters", instructions, re.IGNORECASE)
    if match:
        return int(match.group(1)), int(match.group(2))

    match = re.search(r"(\d{2,4})\s*characters", instructions, re.IGNORECASE)
    if match:
        single_limit = int(match.group(1))
        return single_limit, single_limit  # Fixed range if only one value is given

    return default_range

def count_characters_excluding_spaces(text: str) -> int:
    """Counts the number of characters excluding spaces."""
    return len(text.replace(" ", "").replace("\n", ""))

@app.post("/generate_post", response_class=HTMLResponse)
def generate_post(data: GeneratePostRequest, current_userid: int, db: Session = Depends(get_db)):
    # openai_api_key = os.getenv("OPENAI_API_KEY")
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="OpenAI API Key not found")

    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    llm = ChatOpenAI(model=data.chatgpt_model, openai_api_key=openai_api_key)  # Model from frontend

    instructions = data.instructions.strip() if data.instructions else "No specific instructions"
    default_limit = PLATFORM_CHARACTER_LIMITS.get(data.platform.lower(), (100, 500))
    char_min, char_max = extract_character_limit(instructions, default_limit)

    prompt = ChatPromptTemplate.from_template(f"""
        You are generating highly engaging social media posts for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).

        Post Requirements:
        - Goal: {data.goal.strip()}
        - Target Audience: {data.audience.strip()} (Focus on students & migrants already in Australia)
        - Tone: {data.tone.strip()} (Ensure a human, conversational style, using Australian English)
        - Platform: {data.platform.strip()}
        - Source of Inspiration: {data.source.strip()}
        - Additional Instructions: {instructions} (Consider this additional information while creating the post)

        Content Guidelines:
        - Strictly generate the content only—DO NOT add any extra information, explanations, or introductory text about the length, style, or formatting.
        - Character Limit: Ensure the post is between {char_min}-{char_max} characters.
        - For Instagram & Facebook: Keep it short, punchy, and engaging, using line breaks, emojis, and concise CTAs.
        - For News Articles & Updates, Market Trends, and Festival Posts: Provide at least 1000 characters of meaningful content while maintaining engagement.
        - For News Articles & Updates: Start with the actual news or update, then briefly promote Aussizz services to maintain relevance.
        - For Market Trends: Ensure it connects directly to the brand (e.g., a meme trend linked to Aussizz services).
        - For Festival Posts: Focus on the historical background, cultural significance, and key traditions of the festival. Explain why it is celebrated, how different cultures observe it, and how it is celebrated in Australia. Provide engaging storytelling and meaningful insights. Avoid any promotional content. Ensure the content is engaging and informative.
        - For Twitter (X): Keep it concise and impactful within the {char_min}-{char_max} character limit.
        - For LinkedIn: Maintain a professional yet engaging tone within the {char_min}-{char_max} character limit.
        - For YouTube: Ensure the post is {char_min}-{char_max} characters long and optimized for YouTube descriptions.
        - Avoid: Generic AI-sounding text, overuse of promotional language, repetition.
        - Use Australian English spelling and phrasing throughout.
        - If this additional instruction is related to any of the above Guidelines, then this additional instruction should override the above Guidelines value

        Now, generate an engaging post with a persuasive CTA and include 10-15 relevant hashtags
        - Do not add any guidance or explanatory text as the generated content will be used directly on a page post and use proper line break and indentation
    """)


    response = llm.invoke(prompt.format())
    generated_post = response.content.strip()

    return generated_post

class GeneratePostRequests(BaseModel):
    goal: str
    audience: str
    tone: str
    platform: str
    source: str
    instructions: str = None
    post_content: str  # New field for post content from the frontend
    chatgpt_model: str  # ChatGPT model coming from the frontend

@app.post("/regenerate_post", response_class=HTMLResponse)
def generate_post(data: GeneratePostRequests,
    current_userid: int,  # Comes from the front-end
    db: Session = Depends(get_db)):
    # openai_api_key = os.getenv("OPENAI_API_KEY")
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="OpenAI API Key not found")
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Role-based access control
    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    llm = ChatOpenAI(model=data.chatgpt_model, openai_api_key=openai_api_key)

    instructions = data.instructions.strip() if data.instructions else "No specific instructions"

    # Determine character limits (excluding spaces)
    default_limit = PLATFORM_CHARACTER_LIMITS.get(data.platform.lower(), (100, 500))
    char_min, char_max = extract_character_limit(instructions, default_limit)

    prompt = ChatPromptTemplate.from_template(f"""
        You are generating highly engaging social media posts for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).

        Post Requirements:
        - Goal: {data.goal.strip()}
        - Target Audience: {data.audience.strip()} (Focus on students & migrants already in Australia)
        - Tone: {data.tone.strip()} (Ensure a human, conversational style, using Australian English)
        - Platform: {data.platform.strip()}
        - Source of Inspiration: {data.source.strip()}
        - Existing Post Content: {data.post_content} (Use this as a base and refine and improve it)
        - Additional Instructions: {instructions} (Consider this additional information while creating the post)

        Content Guidelines:
        - Strictly generate the content only—DO NOT add any extra information, explanations, or introductory text about the length, style, or formatting.
        - Character Limit: Ensure the post is between {char_min}-{char_max} characters.
        - For Instagram & Facebook: Keep it short, punchy, and engaging, using line breaks, emojis, and concise CTAs.
        - For News Articles & Updates, Market Trends, and Festival Posts: Provide at least 1000 characters of meaningful content while maintaining engagement.
        - For News Articles & Updates: Start with the actual news or update, then briefly promote Aussizz services to maintain relevance.
        - For Market Trends: Ensure it connects directly to the brand (e.g., a meme trend linked to Aussizz services).
        - For Festival Posts: Focus on the historical background, cultural significance, and key traditions of the festival. Explain why it is celebrated, how different cultures observe it, and how it is celebrated in Australia. Provide engaging storytelling and meaningful insights. Avoid any promotional content. Ensure the content is engaging and informative.
        - For Twitter (X): Keep it concise and impactful within the {char_min}-{char_max} character limit.
        - For LinkedIn: Maintain a professional yet engaging tone within the {char_min}-{char_max} character limit.
        - For YouTube: Ensure the post is {char_min}-{char_max} characters long and optimized for YouTube descriptions.
        - Avoid: Generic AI-sounding text, overuse of promotional language, repetition.
        - Use Australian English spelling and phrasing throughout.
        - If this additional instruction is related to any of the above Guidelines, then this additional instruction should override the the above Guidelines value

        Now, generate an engaging post with a persuasive CTA and include 10-15 relevant hashtags.
        - Do not add any guidance or explanatory text as the generated content will be used directly on a page post and use proper line break and indentation
    """)


    # Generate response from OpenAI
    response = llm.invoke(prompt.format())
    generated_post = response.content.strip()

    return generated_post

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# Create tables (only needed if using SQLite; otherwise, use Alembic migrations)
Base.metadata.create_all(bind=engine)

# Dependency for database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Request model
class ChangePasswordRequest(BaseModel):
    user_id: int
    old_password: str
    new_password: str


@app.put("/change_password_by_id")
def change_password(user_id: int, old_password: str, new_password: str, db: Session = Depends(get_db)):
    # Fetch the user from the database
    user = db.query(ausUser).filter(ausUser.user_id == user_id).first()

    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Allowed roles for password change
    allowed_roles = {"admin", "manager", "user", "guest"}

    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Verify old password
    if not pwd_context.verify(old_password, user.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect old password")

    # Check if new password is different from old password
    if old_password == new_password:
        raise HTTPException(status_code=400, detail="New password cannot be the same as the old password")

    # Hash the new password and update the user record
    user.password_hash = pwd_context.hash(new_password)
    db.commit()
    db.refresh(user)

    # Log the password change event
    log_entry = Log(
        date=datetime.now(),
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Password Changed",
        current_userid=user.user_id,
        log_details=f"{user.name} has changed their password."
    )

    db.add(log_entry)
    db.commit()

    return {"message": "Password changed successfully"}

@app.get("/get_post_by_id/{postid}")
def get_post_by_id(postid: int,
    current_userid: int,  # Comes from the front-end
    db: Session = Depends(get_db)):
    try:
        db = SessionLocal()
        query = text("SELECT * FROM posts WHERE postid = :postid")
        result = db.execute(query, {"postid": postid})
        post = result.fetchone()
        db.close()

        # Fetch the current logged-in user's details using current_userid from the front-end
        current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not current_user:
            raise HTTPException(status_code=404, detail="Current user not found")

        # Role-based access control
        allowed_roles = {"admin", "manager", "user", "guest"}
        if current_user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

        if post:
            return {"post": dict(post._mapping)}
        else:
            raise HTTPException(status_code=404, detail="Post not found")

    except Exception as e:
        db.close()
        raise HTTPException(status_code=500, detail=str(e))

class NewsItem(Base):
    __tablename__ = "news_items"

    newsid = Column(Integer, primary_key=True, index=True)
    newspull_date = Column(Date, default=date.today)
    article_title = Column(Text, nullable=True)
    article_content = Column(Text, nullable=True)
    article_url = Column(Text, nullable=True)
    article_image = Column(Text, nullable=True)
    article_posted_date = Column(TIMESTAMP, default=datetime.utcnow)

# Create tables
Base.metadata.create_all(bind=engine)

# Pydantic Schema
class NewsItemCreate(BaseModel):
    article_title: str
    article_content: str
    article_url: str
    article_image: str
    article_posted_date: datetime

class NewsItemResponse(NewsItemCreate):
    newsid: int
    newspull_date: date

# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Add News Item
@app.post("/add_news_item", response_model=NewsItemResponse)
def add_news_item(news: NewsItemCreate, db: Session = Depends(get_db)):
    new_news = NewsItem(
        article_title=news.article_title,
        article_content=news.article_content,
        article_url=news.article_url,
        article_image=news.article_image,
        article_posted_date=news.article_posted_date
    )
    db.add(new_news)
    db.commit()
    db.refresh(new_news)
    return new_news

# Get All News Items
@app.get("/get_news_items", response_model=list[NewsItemResponse])
def get_news_items(current_userid: int, db: Session = Depends(get_db)):
    # Fetch the current logged-in user's details using current_userid from the front-end
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Role-based access control
    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    return db.query(NewsItem).all()

# Get News Item by ID
@app.get("/get_news_item_by_id/{newsid}", response_model=NewsItemResponse)
def get_news_item_by_id(newsid: int, current_userid: int, db: Session = Depends(get_db)):
    # Fetch the current logged-in user's details using current_userid from the front-end
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Role-based access control
    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    news_item = db.query(NewsItem).filter(NewsItem.newsid == newsid).first()
    if not news_item:
        raise HTTPException(status_code=404, detail="News item not found")
    return news_item

class ClientData(Base):
    __tablename__ = "client_data"

    id = Column(Integer, primary_key=True, index=True)
    data = Column(JSONB, nullable=False)
    added_date = Column(Date, server_default=func.current_date())

# Create the table in the database
Base.metadata.create_all(bind=engine)

# Pydantic model for request validation
class ClientDataSchema(BaseModel):
    data: dict  # Ensure incoming data is JSON

# Dependency to get the database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def generate_unique_filename(filename: str) -> str:
    """Generate a unique filename to prevent overwriting."""
    file_extension = filename.split(".")[-1].lower()

    if file_extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Invalid file type. Allowed types: jpg, jpeg, png")

    random_str = ''.join(random.choices(string.ascii_letters + string.digits, k=6))
    new_filename = f"{filename.split('.')[0]}_{random_str}.{file_extension}"
    return new_filename

@app.post("/upload_img")
async def upload_img(
    files: List[UploadFile] = File(...),
    img_type: str = Form(...),
    user_id: int = Form(...),
    db: Session = Depends(get_db)
):
    try:
        user = db.query(ausUser).filter(ausUser.user_id == user_id).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found.")

        allowed_roles = {"admin", "manager", "user", "guest"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

        if img_type.lower() == "post":
            save_dir = POST_IMG_DIR

            if len(files) > 5:
                raise HTTPException(status_code=400, detail="You can upload up to 5 images only.")

            saved_filenames = []
            for file in files:
                new_filename = generate_unique_filename(file.filename)
                file_path = Path(save_dir) / new_filename
                with file_path.open("wb") as buffer:
                    shutil.copyfileobj(file.file, buffer)
                saved_filenames.append(new_filename)

            return {
                "message": "Post images uploaded successfully.",
                "file_paths": ",".join(saved_filenames)
            }

        elif img_type.lower() == "profile":
            if len(files) != 1:
                raise HTTPException(status_code=400, detail="Only one profile image can be uploaded.")

            file = files[0]
            save_dir = PROFILE_IMG_DIR
            new_filename = generate_unique_filename(file.filename)
            file_path = Path(save_dir) / new_filename
            with file_path.open("wb") as buffer:
                shutil.copyfileobj(file.file, buffer)

            user.profile_img = new_filename
            db.commit()

            log_entry = Log(
                date=datetime.utcnow(),
                user_email=user.email,
                user_name=user.name,
                user_role=user.role,
                user_action="Profile Img Uploaded",
                current_userid=user.user_id,
                log_details=f"{user.name} uploaded a new profile image."
            )

            db.add(log_entry)
            db.commit()

            return {
                "message": "Profile image uploaded successfully",
                "file_path": str(file_path)
            }

    except HTTPException as http_exc:
        raise http_exc
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Internal server error:{str(e)}")


@app.delete("/delete_img_by_id")
def delete_img_by_id(
    user_id: int,
    db: Session = Depends(get_db)  # Database session
):
    # Fetch the user from the database
    user = db.query(ausUser).filter(ausUser.user_id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found.")

    # Check if the user's role is allowed to delete images
    allowed_roles = {"admin", "manager", "user"}
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact the manager.")

    # Check if the user has a profile image
    if not user.profile_img:
        raise HTTPException(status_code=400, detail="No profile image found for this user.")

    # Construct file path
    file_path = os.path.join(PROFILE_IMG_DIR, user.profile_img)

    # Delete the file if it exists
    if os.path.exists(file_path):
        os.remove(file_path)

    # Remove the profile image reference from the database
    user.profile_img = None
    db.commit()

    # Fetch user details for logging
    current_user = db.query(ausUser).filter(ausUser.user_id == user_id).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found.")

    # Create log entry for profile image deletion
    log_details = f"{current_user.name} has deleted their profile image."

    log_entry = Log(
        user_email=current_user.email,
        user_name=current_user.name,
        user_role=current_user.role,
        user_action="Profile Image Deleted",
        current_userid=current_user.user_id,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    return {"message": "Profile image deleted successfully."}

class Parameter(Base):
    __tablename__ = "parameter"
    paraid = Column(Integer, primary_key=True, index=True)
    param_type = Column(String(100), nullable=False)
    param_value = Column(Text, nullable=False)

# Create the database tables
Base.metadata.create_all(bind=engine)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Pydantic Model for Request Body
class ParameterCreate(BaseModel):
    param_type: str
    param_value: str


def fix_paraid_sequence(db: Session):
    db.execute(text("""
        SELECT setval(
            pg_get_serial_sequence('parameter', 'paraid'),
            (SELECT COALESCE(MAX(paraid), 1) FROM parameter),
            true
        );
    """))
    db.commit()

# API to add a parameter
@app.post("/add_para")
def add_parameter(
    param: ParameterCreate,
    current_userid: int,  # Comes from the front-end
    db: Session = Depends(get_db)
):
    try:
        # Fetch the current logged-in user's details using current_userid from the front-end
        current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not current_user:
            raise HTTPException(status_code=404, detail="Current user not found")

        # Check if the user has a valid role
        allowed_roles = {"admin", "manager", "user",}
        if current_user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

        # Add new parameter to the database
        new_param = Parameter(param_type=param.param_type, param_value=param.param_value)
        db.add(new_param)
        db.commit()
        db.refresh(new_param)

        # Create log entry for adding the new parameter
        log_details = f"{current_user.name} has added a new parameter {new_param.param_type}."

        log_entry = Log(
            user_email=current_user.email,  # Fetched from the database
            user_name=current_user.name,    # Fetched from the database
            user_role=current_user.role,    # Fetched from the database
            user_action="Parameter Added",
            current_userid=current_userid,  # Comes from the front-end
            para_id=new_param.paraid,  # Store generated paraid in para_id
            log_details=log_details
        )

        db.add(log_entry)
        db.commit()

        return {"message": "Parameter added successfully", "parameter": new_param}

    except SQLAlchemyError as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))

@app.put("/update_para_by_para_type")
def update_para_by_para_type(
    data: ParameterCreate,
    current_userid: int,  # Comes from frontend
    db: Session = Depends(get_db)
):
    try:
        # Fetch user details based on `current_userid`
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Check if the user has the required roles (admin, manager, user, guest)
        allowed_roles = ["admin", "manager", "user"]
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied, contact manager")

        # Check if param_type exists in the database
        param = db.query(Parameter).filter(Parameter.param_type == data.param_type).first()

        if param:
            # If param_type exists and value is different, update it
            if param.param_value != data.param_value:
                old_value = param.param_value  # Store old value for logging
                param.param_value = data.param_value
                db.commit()
                db.refresh(param)

                # Log the update action
                log_details = f"{user.name} updated parameter '{param.param_type}'."
                log_entry = Log(
                    user_email=user.email,
                    user_name=user.name,
                    user_role=user.role,
                    user_action="Parameter updated",
                    current_userid=user.user_id,
                    para_id=param.paraid,
                    log_details=log_details
                )
                db.add(log_entry)
                db.commit()

                return {
                    "message": "Parameter updated successfully",
                    "updated_param": {
                        "param_type": param.param_type,
                        "param_value": param.param_value
                    }
                }
            else:
                return {"message": "No changes detected, parameter remains the same"}

        else:
            # If param_type does not exist, insert a new record
            new_param = Parameter(param_type=data.param_type, param_value=data.param_value)
            db.add(new_param)
            db.commit()
            db.refresh(new_param)

            # Log the new insertion
            log_details = f"{user.name} added a new parameter '{new_param.param_type}'."
            log_entry = Log(
                user_email=user.email,
                user_name=user.name,
                user_role=user.role,
                user_action="Parameter added",
                current_userid=user.user_id,
                para_id=new_param.paraid,
                log_details=log_details
            )
            db.add(log_entry)
            db.commit()

            return {
                "message": "New parameter added successfully",
                "new_param": {
                    "param_type": new_param.param_type,
                    "param_value": new_param.param_value
                }
            }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error updating parameter: {str(e)}")

# API to delete a parameter by ID
@app.delete("/delete_para_by_id/{paraid}")
def delete_parameter(
    paraid: int,
    current_userid: int,  # Comes from frontend
    db: Session = Depends(get_db)
):
    # Fetch the parameter
    param = db.query(Parameter).filter(Parameter.paraid == paraid).first()
    if not param:
        raise HTTPException(status_code=404, detail="Parameter not found")

    # Fetch user details based on current_userid
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Role-based access control
    allowed_roles = ["admin", "manager", "user"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Delete the parameter
    db.delete(param)
    db.commit()

    # Log the parameter deletion event
    log_details = f"{user.name} deleted the parameter '{param.param_type}'."

    log_entry = Log(
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        current_userid=user.user_id,
        log_details=log_details,
        user_action="Parameter deleted",
        para_id=paraid  # Storing the deleted parameter ID in logs
    )

    db.add(log_entry)
    db.commit()

    return {"message": "Parameter deleted successfully"}

@app.put("/update_para_by_id/{paraid}")
def update_parameter(
    paraid: int,
    param_type: str,
    param_value: str,
    current_userid: int,  # Comes from frontend
    db: Session = Depends(get_db)
):
    # Check if the parameter exists
    param = db.query(Parameter).filter(Parameter.paraid == paraid).first()
    if not param:
        raise HTTPException(status_code=404, detail="Parameter not found")

    # Fetch user details based on `current_userid`
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Check the user's role and if they are authorized to update the parameter
    allowed_roles = ["admin", "manager", "user"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

    # Proceed with the parameter update if user has valid role
    param.param_type = param_type
    param.param_value = param_value
    db.commit()
    db.refresh(param)

    # Log the update action
    log_details = f"{user.name} updated the parameter '{param.param_type}'."

    log_entry = Log(
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Parameter updated",
        current_userid=user.user_id,
        para_id=paraid,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    return {"message": "Parameter updated successfully", "parameter": param}



@app.delete("/delete_aus_user_by_id/{user_id}")
def delete_aus_user(
    user_id: int,
    current_userid: int,  # Comes from frontend
    db: Session = Depends(get_db)
):
    # Fetch the user to be deleted
    user = db.query(ausUser).filter(ausUser.user_id == user_id).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Fetch details of the user performing the action
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Check if the current user's role allows them to delete
    allowed_roles = ['admin', 'manager']
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Log the deletion action
    log_details = f"{current_user.name} deleted user {user.name})."

    log_entry = Log(
        user_email=current_user.email,
        user_name=current_user.name,
        user_role=current_user.role,
        user_action="User deleted",
        current_userid=current_user.user_id,
        user_id=user_id,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    # Delete the user
    db.delete(user)
    db.commit()

    return {"message": "User deleted successfully"}
@app.delete("/delete_post_by_id/{postid}")
def delete_post(
    postid: int,
    current_userid: int,  # Comes from frontend
    db: Session = Depends(get_db)
):
    # Fetch the post to be deleted
    post = db.query(Post).filter(Post.postid == postid).first()
    if not post:
        raise HTTPException(status_code=404, detail="Post not found")

    # Fetch details of the user performing the action
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Check if the current user has the right role to delete the post
    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Check if the post is associated with an event
    if post.eventid:
        event = db.query(Event).filter(Event.id == post.eventid).first()
        if event:
            # Remove postid from post_generated column
            if event.post_generated:
                post_ids = event.post_generated.split(", ")
                post_ids = [pid for pid in post_ids if pid != str(postid)]  # Remove the postid
                event.post_generated = ", ".join(post_ids) if post_ids else None
                db.commit()  # Update the events table

    # Log the deletion action
    log_details = f"{current_user.name} deleted post {post.post_title}."

    log_entry = Log(
        user_email=current_user.email,
        user_name=current_user.name,
        user_role=current_user.role,
        user_action="Post deleted",
        current_userid=current_user.user_id,
        post_id=postid,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    # Delete the post
    db.delete(post)
    db.commit()

    return {"message": "Post deleted successfully"}

@app.delete("/delete_event_by_id/{event_id}")
def delete_event(
    event_id: int,
    current_userid: int,  # Comes from frontend
    db: Session = Depends(get_db)
):
    # Fetch user details based on `current_userid`
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Check if the user has a valid role (admin, manager, user, or guest)
    allowed_roles = ["admin", "manager", "user"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Check if the event exists
    event = db.query(Event).filter(Event.id == event_id).first()
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")

    # Log the deletion action
    log_details = f"{user.name} deleted the event '{event.title}'."
    log_entry = Log(
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Event deleted",
        current_userid=user.user_id,
        event_id=event_id,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    # Delete the event
    db.delete(event)
    db.commit()

    return {"message": "Event deleted successfully"}



@app.get("/get_events")
def get_events():
    try:
        db = SessionLocal()
        query = text("SELECT * FROM events")
        result = db.execute(query)
        events = result.fetchall()
        db.close()

        return [dict(row._mapping) for row in events]
    except Exception as e:
        db.close()
        raise HTTPException(status_code=500, detail=str(e))





# Dependency to get database session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# Pydantic model for input
class UserCheckRequest(BaseModel):
    email: EmailStr
    current_userid: int  # Both values come from frontend

@app.post("/check_if_email_exists")
def check_if_email_exists(
    user: UserCheckRequest,
    db: Session = Depends(get_db)
):
    # Step 1: Verify if current_userid exists in aus_users table
    current_user = db.query(ausUser).filter(ausUser.user_id == user.current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Error: Current user not found")

    # Step 2: Check if the current_user's role is admin, manager, user, or guest
    if current_user.role.lower() not in ["admin", "manager"]:
        raise HTTPException(status_code=403, detail="Access denied, contact manager")

    # Step 3: Check if the email already exists
    existing_user = db.query(ausUser).filter(ausUser.email == user.email).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Error: Email already exists")

    # If email does not exist, return a message
    return {"message": "Create a username"}



@app.put("/change_pass_by_id_admin")
def change_pass_by_id(
    current_userid: int,  # Current user ID (to verify admin)
    user_id: int,  # Target user ID
    db: Session = Depends(get_db)  # Database session
):
    try:
        # Fetch the current logged-in user's details
        current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not current_user:
            raise HTTPException(status_code=404, detail="Current user not found")

        if current_user.role.lower() not in ["admin", "manager"]:
            raise HTTPException(status_code=403, detail="Permission denied. Only Admins and Managers can reset passwords.")

        # Fetch the user to change password
        user_to_update = db.query(ausUser).filter(ausUser.user_id == user_id).first()
        if not user_to_update:
            raise HTTPException(status_code=404, detail="User not found")

        # Generate a new random password
        new_password = generate_password()
        hashed_password = hash_password(new_password)

        # Update the password
        user_to_update.password_hash = hashed_password
        db.commit()

        # Log the password reset event
        log_details = f"{current_user.name} reset the password for {user_to_update.name}."

        log_entry = Log(
            user_email=current_user.email,
            user_name=current_user.name,
            user_role=current_user.role,
            user_action="Password Reset by Admin",
            current_userid=current_user.user_id,
            user_id=user_to_update.user_id,
            log_details=log_details
        )

        db.add(log_entry)
        db.commit()

        # Prepare and send email notification with the new password
        email_subject = "Your Password Has Been Reset"
        email_body = f"""
<!DOCTYPE html>
<html>
<head>
    <title>Password Reset</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f3f3f3; padding: 20px;">
    <div style="max-width: 600px; margin: auto; background-color: #ffffff; padding: 20px; border-radius: 8px; text-align: center;">
        <div style="background-color: #222F3A; padding: 20px; border-top-left-radius: 8px; border-top-right-radius: 8px; text-align: center;">
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                    <td align="center">
                        <img src="cid:aussizzlogo" alt="Aussizz Marketing" style="height: 40px; vertical-align: middle;">
                        <span style="color: #ffffff; font-size: 24px; font-weight: bold; vertical-align: middle; margin-left: 10px;">Aussizz Marketing</span>
                    </td>
                </tr>
            </table>
        </div>

        <div style="padding: 20px; text-align: left; color: #000000;">
            <h2 style="color: #000000;">Your Password Has Been Reset</h2>
            <p style="color: #000000;">Hello <strong>{user_to_update.name}</strong>,</p>
            <p style="color: #000000;">Your password has been successfully reset. Here are your new login credentials:</p>
            <p style="color: #000000;"><strong>Username:</strong> <a href="mailto:{user_to_update.email}">{user_to_update.email}</a></p>
            <p><strong>Password:</strong> <span style="background-color: #f3f3f3; padding: 10px; border-radius: 5px; font-weight: bold;">{new_password}</span></p>
            <p>Please keep your credentials secure.</p>
        </div>

        <div style="padding: 20px; font-size: 14px; color: #000000;">
            <p>Regards,</p>
            <p style="color: #000000;"><strong>Aussizz Marketing Team</strong></p>
        </div>
    </div>
</body>
</html>
        """

        # Send the email
        email_response = send_email(user_to_update.email, email_subject, email_body)

        if email_response:
            return {"msg": "Password updated successfully and email sent", "new_password": new_password}
        else:
            return {"msg": "Password updated successfully, but there was an error sending the email", "new_password": new_password}

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error updating password: {str(e)}")

@app.get("/get_logs")
def get_logs():
    try:
        db: Session = SessionLocal()
        query = text("SELECT * FROM logs")
        result = db.execute(query)
        logs = result.fetchall()
        db.close()

        return {"logs": [dict(row._mapping) for row in logs]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/latest_five_posts")
def get_latest_five_posts():
    try:
        db = SessionLocal()
        query = text("SELECT * FROM posts ORDER BY post_schedule_date_time DESC LIMIT 5")
        result = db.execute(query)
        posts = result.fetchall()
        db.close()

        return {"latest_five_posts": [dict(row._mapping) for row in posts]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/post_by_users")
def get_post_by_users(current_userid: int, db: Session = Depends(get_db)):
    # Fetch the current logged-in user's details using current_userid from the front-end
    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    # Role-based access control
    allowed_roles = {"admin", "manager"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    try:
        query = text("""
            SELECT u.name,  -- Ensure 'name' is the correct column in aus_users
                COUNT(CASE WHEN p.post_source = 'News Article' THEN 1 END) AS news_article_post_count,
                COUNT(CASE WHEN p.post_source IN ('Events', 'Calendar') THEN 1 END) AS calendar_event_post_count,
                COUNT(CASE WHEN p.post_source NOT IN ('News Article', 'Events', 'Calendar') THEN 1 END) AS general_post_count
            FROM posts p
            JOIN aus_users u ON CAST(p.posted_by AS INT) = u.user_id
            WHERE p.posted_by IS NOT NULL
            GROUP BY u.name
        """)

        result = db.execute(query).fetchall()
        users_data = [
            {
                "user_name": row.name,
                "news_article_post_count": row.news_article_post_count,
                "calendar_event_post_count": row.calendar_event_post_count,
                "general_post_count": row.general_post_count
            }
            for row in result
        ]
        return {"users": users_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class Template(Base):
    __tablename__ = "template"

    template_id = Column(Integer, primary_key=True, index=True)
    template_title = Column(String(255), nullable=False)
    template_content = Column(Text, nullable=True)
    template_params = Column(Text, nullable=True)
    created_date = Column(TIMESTAMP, server_default=func.now())
    added_by = Column(Integer, nullable=False)
    chatgpt_model = Column(String(255), nullable=True)   # New column chatgpt_model

# Pydantic Schema
class TemplateCreate(BaseModel):
    template_title: str
    template_content: str | None = None
    template_params: str | None = None
    chatgpt_model: str | None = None


@app.post("/add_template/")
async def add_template(
    template: TemplateCreate,
    current_userid: int,
    db: Session = Depends(get_db)
):
    try:
        current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not current_user:
            raise HTTPException(status_code=404, detail="Current user not found")

        allowed_roles = {"admin", "manager", "user"}
        if current_user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied. Contact the manager.")

        # Create a new template instance
        new_template = Template(
            template_title=template.template_title,
            template_content=template.template_content,
            template_params=template.template_params,
            added_by=current_userid,
            chatgpt_model = template.chatgpt_model
        )

        # Add template to the database
        db.add(new_template)
        db.commit()
        db.refresh(new_template)

        # Create a log entry
        log_details = f"{current_user.name} has added a new template '{template.template_title}'."

        log_entry = Log(
            user_email=current_user.email,
            user_name=current_user.name,
            user_role=current_user.role,
            user_action="Template Added",
            current_userid=current_userid,
            log_details=log_details,
            template_id=new_template.template_id # Associate log entry with template
        )

        db.add(log_entry)
        db.commit()

        return {"message": "Template added successfully", "template_id": new_template.template_id}

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/get_template_by_id/{template_id}")
def get_template_by_id(template_id: int):
    try:
        db = SessionLocal()
        query = text("SELECT * FROM template WHERE template_id = :template_id")
        result = db.execute(query, {"template_id": template_id})
        template = result.fetchone()
        db.close()

        if template:
            return {"template": dict(template._mapping)}  # Convert row to dictionary
        else:
            raise HTTPException(status_code=404, detail="Template not found")

    except Exception as e:
        db.close()
        raise HTTPException(status_code=500, detail=str(e))


@app.put("/update_template_by_id/{template_id}")
def update_template_by_id(
    template_id: int,
    template: TemplateCreate,
    current_userid: int,  # Comes from the front-end
    db: Session = Depends(get_db)
):
    # Fetch the template from the database
    db_template = db.query(Template).filter(Template.template_id == template_id).first()
    if not db_template:
        raise HTTPException(status_code=404, detail="Template not found")

    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Update fields if provided
    if template.template_title is not None:
        db_template.template_title = template.template_title
    if template.template_content is not None:
        db_template.template_content = template.template_content
    if template.template_params is not None:
        db_template.template_params = template.template_params
    if template.chatgpt_model is not None:
        db_template.chatgpt_model = template.chatgpt_model

    # Commit changes
    db.commit()
    db.refresh(db_template)

    # Create log entry for the template update
    log_details = f"{current_user.name} has updated the template '{db_template.template_title}'."

    log_entry = Log(
        template_id=db_template.template_id,
        user_email=current_user.email,
        user_name=current_user.name,
        user_role=current_user.role,
        user_action="Template Updated",
        current_userid=current_userid,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    return {"message": "Template updated successfully", "template_id": db_template.template_id}



@app.delete("/delete_template_by_id/{template_id}")
def delete_template_by_id(
    template_id: int,
    current_userid: int,  # Comes from frontend
    db: Session = Depends(get_db)
):
    # Fetch user details based on `current_userid`
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Check if the user has a valid role (admin, manager, user, or guest)
    allowed_roles = ["admin", "manager", "user"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Check if the template exists
    template = db.query(Template).filter(Template.template_id == template_id).first()
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    # Log the deletion action
    log_details = f"{user.name} deleted the template '{template.template_title}'."
    log_entry = Log(
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Template Deleted",
        current_userid=user.user_id,
        template_id=template_id,  # Logging the deleted template ID
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    # Delete the template
    db.delete(template)
    db.commit()

    return {"message": "Template deleted successfully"}



@app.get("/get_templates")
def get_templates():
    try:
        db = SessionLocal()
        query = text("SELECT * FROM template")
        result = db.execute(query)
        templates = result.fetchall()
        db.close()

        return {"templates": [dict(row._mapping) for row in templates]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




class ImageCheckRequest(BaseModel):
    image_name_with_type: str  # Example: "user123.jpg"
    image_category: str  # "post" or "profile"

@app.post("/check_img_present")
def check_img_present(image: ImageCheckRequest):
    # Extract file extension
    file_name, dot, file_extension = image.image_name_with_type.rpartition(".")

    # Validate file extension
    if not file_extension or file_extension.lower() not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Invalid file extension")

    # Determine directory based on category
    if image.image_category.lower() == "post":
        image_dir = POST_IMG_DIR
    elif image.image_category.lower() == "profile":
        image_dir = PROFILE_IMG_DIR
    else:
        raise HTTPException(status_code=400, detail="Invalid image category. Use 'post' or 'profile'.")

    # Construct the full image path
    image_path = image_dir / image.image_name_with_type

    # Check if the image exists
    if not image_path.exists():
        raise HTTPException(status_code=404, detail="Error: Image not found")

    return {"message": "Image exists", "image_path": str(image_path)}




@app.get("/post_by_user_id/{user_id}")
def get_post_by_user_id(user_id: int,
    current_userid:
    int, db: Session = Depends(get_db)):

    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Allowed roles
    allowed_roles = {"admin", "manager", "user"}
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")
    try:
        query = text("""
            SELECT u.name,
                COALESCE(COUNT(CASE WHEN p.post_source = 'News Article' THEN 1 END), 0) AS news_article_post_count,
                COALESCE(COUNT(CASE WHEN p.post_source IN ('Events', 'Calendar') THEN 1 END), 0) AS calendar_event_post_count,
                COALESCE(COUNT(CASE WHEN p.post_source NOT IN ('News Article', 'Events', 'Calendar') THEN 1 END), 0) AS general_post_count
            FROM aus_users u
            LEFT JOIN posts p ON CAST(p.posted_by AS VARCHAR) = CAST(u.user_id AS VARCHAR)
            WHERE u.user_id = :user_id
            GROUP BY u.name
        """)

        result = db.execute(query, {"user_id": user_id}).fetchone()

        if result is None:
            return {"message": "No posts posted"}

        user_data = {
            "user_name": result.name,
            "news_article_post_count": result.news_article_post_count,
            "calendar_event_post_count": result.calendar_event_post_count,
            "general_post_count": result.general_post_count
        }

        return {"user": user_data}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/post_count")
def get_post_counts(
    current_userid:
    int, db: Session = Depends(get_db)):

    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Allowed roles
    allowed_roles = {"admin", "manager", "user", "guest"}
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")
    try:
        last_30_days = (datetime.utcnow() - timedelta(days=30)).strftime('%Y-%m-%d')

        news_query = text("SELECT COUNT(*) FROM posts WHERE post_source = 'News Article'")
        calendar_event_query = text("SELECT COUNT(*) FROM posts WHERE post_source IN ('Events', 'Calendar')")
        general_query = text("SELECT COUNT(*) FROM posts WHERE post_source NOT IN ('News Article', 'Events', 'Calendar')")
        total_query = text("SELECT COUNT(*) FROM posts")

        news_last_30_query = text(f"SELECT COUNT(*) FROM posts WHERE post_source = 'News Article' AND post_schedule_date_time >= '{last_30_days}'")
        calendar_event_last_30_query = text(f"SELECT COUNT(*) FROM posts WHERE post_source IN ('Events', 'Calendar') AND post_schedule_date_time >= '{last_30_days}'")
        general_last_30_query = text(f"SELECT COUNT(*) FROM posts WHERE post_source NOT IN ('News Article', 'Events', 'Calendar') AND post_schedule_date_time >= '{last_30_days}'")
        total_last_30_query = text(f"SELECT COUNT(*) FROM posts WHERE post_schedule_date_time >= '{last_30_days}'")

        template_query = text("SELECT COUNT(*) FROM template_posts")
        template_last_30_query = text(f"SELECT COUNT(*) FROM template_posts WHERE created >= '{last_30_days}'")

        news_count = db.execute(news_query).scalar()
        calendar_event_count = db.execute(calendar_event_query).scalar()
        general_count = db.execute(general_query).scalar()
        total_count = db.execute(total_query).scalar()

        news_last_30_count = db.execute(news_last_30_query).scalar()
        calendar_event_last_30_count = db.execute(calendar_event_last_30_query).scalar()
        general_last_30_count = db.execute(general_last_30_query).scalar()
        total_last_30_count = db.execute(total_last_30_query).scalar()

        template_count = db.execute(template_query).scalar()
        template_last_30_count = db.execute(template_last_30_query).scalar()

        return {
            "news_article_post_count": news_count,
            "calendar_event_post_count": calendar_event_count,
            "general_post_count": general_count,
            "total_post_count": total_count,
            "template_count": template_count,
            "last_30_days": {
                "news_article_post_count": news_last_30_count,
                "calendar_event_post_count": calendar_event_last_30_count,
                "general_post_count": general_last_30_count,
                "template_count": template_last_30_count
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class TemplatePosts(Base):
    __tablename__ = "template_posts"
    template_id = Column(Integer, primary_key=True, autoincrement=True)
    template_title = Column(Text, nullable=False)
    template_content = Column(Text, nullable=False)
    template_img = Column(Text, nullable=True)
    created = Column(TIMESTAMP, server_default=func.now())
    chatgpt_model = Column(Text(255), nullable=True)
    scheduled_date_time = Column(TIMESTAMP, nullable=True)
    time_zone = Column(Text(255), nullable=True)
    status = Column(Text(255), nullable=False)
    posted = Column(Boolean, server_default="false")
    template_platform = Column(Text(255), nullable=True)
    image_url = Column(Text, nullable=True)
    posting_for = Column(Text, nullable=True)
    # Facebook fields
    facebook_image_url = Column(Text, nullable=True)
    facebook_image_upload = Column(Text, nullable=True)
    facebook_video_url = Column(Text, nullable=True)

    # Instagram fields
    insta_image_url = Column(Text, nullable=True)
    insta_image_upload = Column(Text, nullable=True)
    insta_video_url = Column(Text, nullable=True)

    # LinkedIn fields
    linkedin_image_url = Column(Text, nullable=True)
    linkedin_image_upload = Column(Text, nullable=True)
    linkedin_video_url = Column(Text, nullable=True)
    linkedin_docs = Column(Text, nullable=True)

    # Twitter fields
    twitter_image_url = Column(Text, nullable=True)
    twitter_image_upload = Column(Text, nullable=True)
    twitter_video_url = Column(Text, nullable=True)

    # Platform content fields
    facebook_content = Column(Text, nullable=True)
    twitter_content = Column(Text, nullable=True)
    insta_content = Column(Text, nullable=True)
    linkedin_content = Column(Text, nullable=True)
    api_group_ids = Column(Text, nullable=True)
    



class RegenerateTemplateRequest(BaseModel):
    content: str
    chatgpt_model: str = "gpt-4"  # Default model
    generate_img: bool = False  # Default is False
    instruction: str

@app.post("/regenerate_template")
def regenerate_template(request: RegenerateTemplateRequest, db: Session = Depends(lambda: None)):
    if not request.content.strip():
        raise HTTPException(status_code=400, detail="Content cannot be empty")

    # Initialize OpenAI with the specified model
    llm = ChatOpenAI(model=request.chatgpt_model, openai_api_key=api_key)

    # Enhance content using ChatGPT
    prompt_template = ChatPromptTemplate.from_template("Make this content more attractive: {content} and user instruction: {instruction} (use this instruction if they are releated to post content generations)")
    prompt = prompt_template.format(content=request.content, instruction=request.instruction)
    response = llm.invoke(prompt)
    enhanced_content = response.content if hasattr(response, "content") else str(response)

    # Generate an image only if generate_img is True
    image_name = None
    if request.generate_img:
        # ✅ Generate a descriptive image prompt using ChatGPT
        image_prompt_template = ChatPromptTemplate.from_template(f"""
            You are an expert in **AI-generated visual content**. Your task is to create **a highly detailed image prompt** for dalle.

            **Generated Post Content for Context:**
            {enhanced_content.strip()}

            user instruction: {request.instruction} (use this instruction if they are releated to image generations)

            **Ensure the image:**
            - Feels authentic and realistic (avoid overly stylized or AI-generated appearances).
            - Avoids exaggerated, fantasy-like elements such as glowing effects, oversized props, or surreal backgrounds.
            - Has a clean, minimalistic composition that focuses on the core message, avoiding unnecessary clutter.
            - If celebrating an achievement (e.g., visa approvals), visually communicate the milestone clearly and effectively.
            - For festive themes (e.g., Holi), include a **clear greeting or celebratory message prominently at the top of the image**.
            - The text should be **naturally integrated into the image** rather than added afterward and should be bold to look.
        """)

        response = llm.invoke(image_prompt_template.format())
        detailed_image_prompt = response.content.strip()

        dalle_response = requests.post(
            "https://api.openai.com/v1/images/generations",
            headers={"Authorization": f"Bearer {api_key}"},
            json={"model": "dall-e-3", "prompt": detailed_image_prompt, "n": 1, "size": "1024x1024"}
        )
        image_url = dalle_response.json().get("data", [{}])[0].get("url", "")

        if image_url:
            image_name = f"generated_img_{uuid.uuid4().hex}.png"
            image_path = IMAGE_DIR / image_name
            img_data = requests.get(image_url).content
            with open(image_path, "wb") as img_file:
                img_file.write(img_data)

    return {
        "original_content": request.content,
        "enhanced_content": enhanced_content,
        "image_name": image_name  # Returns None if no image was generated
    }

def generate_image(content):
    """Generates an image and saves it with a unique filename."""
    # ✅ Generate a descriptive image prompt using ChatGPT
    image_prompt_template = ChatPromptTemplate.from_template(f"""
        You are an expert in **AI-generated visual content**. Your task is to create **a highly detailed image prompt** for dalle.

        **Generated Post Content for Context:**
        {content.strip()}

        **Ensure the image:**
        - Feels authentic and realistic (avoid overly stylized or AI-generated appearances).
        - Avoids exaggerated, fantasy-like elements such as glowing effects, oversized props, or surreal backgrounds.
        - Has a clean, minimalistic composition that focuses on the core message, avoiding unnecessary clutter.
        - If celebrating an achievement (e.g., visa approvals), visually communicate the milestone clearly and effectively.
        - For festive themes (e.g., Holi), include a **clear greeting or celebratory message prominently at the top of the image**.
        - The text should be **naturally integrated into the image** rather than added afterward and should be bold to look.
    """)

    response = llm.invoke(image_prompt_template.format())
    detailed_image_prompt = response.content.strip()

    # Generate image using OpenAI DALL·E
    dalle_response = requests.post(
        "https://api.openai.com/v1/images/generations",
        headers={"Authorization": f"Bearer {api_key}"},
        json={"model": "dall-e-3", "prompt": detailed_image_prompt, "n": 1, "size": "1024x1024"}
    )
    image_url = dalle_response.json().get("data", [{}])[0].get("url", "")

    # Save image to local directory with a unique filename
    if image_url:
        unique_filename = f"generated_image_{uuid.uuid4().hex}.png"
        image_path = IMAGE_DIR / unique_filename
        img_data = requests.get(image_url).content
        with open(image_path, "wb") as img_file:
            img_file.write(img_data)
        return unique_filename  # Return only the filename to store in the database

    return None
def get_fernet():
    """Retrieves encryption key and initializes Fernet."""
    secret_key = os.getenv("SECRET_KEY")
    if not secret_key:
        raise HTTPException(status_code=500, detail="SECRET_KEY is missing in environment variables")
    return Fernet(secret_key.encode())

def decrypt_value(encrypted_value: str) -> str:
    """Decrypts a value using Fernet."""
    fernet = get_fernet()
    try:
        return fernet.decrypt(encrypted_value.encode()).decode()
    except Exception:
        raise HTTPException(status_code=401, detail="Invalid or corrupt access token")


class TemplatePostRequest(BaseModel):
    title: str
    parameters: dict
    generate_img: bool = False # Default is False
    access_token: str

@app.post("/add_templates_posts")
def add_templates_posts(request: TemplatePostRequest, db: Session = Depends(get_db)):
    # 🔹 Step 1: Authenticate user using access_token
    param_record = db.query(APICred).filter(APICred.parameter == "access_token").first()

    if not param_record:
        raise HTTPException(status_code=401, detail="Access token not found in database")

    try:
        decrypted_token = decrypt_value(param_record.param_value)
        if decrypted_token != request.access_token:
            raise HTTPException(status_code=401, detail="Invalid access token")
    except HTTPException as e:
        raise e
    except Exception:
        raise HTTPException(status_code=401, detail="Error decrypting access token")

    # 🔹 Step 2: Fetch and process the template
    template = db.query(Template).filter(Template.template_title == request.title).first()
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    chatgpt_model = template.chatgpt_model or "gpt-4"

    def replace_placeholders(content, parameters):
        """Replaces placeholders in the template content and validates parameters."""
        missing_keys = []
        extra_keys = set(parameters.keys()) - set(re.findall(r"\{\{(.*?)\}\}", content))

        def replacer(match):
            key = match.group(1).strip()
            if key not in parameters:
                missing_keys.append(key)
                return f"{{{{{key}}}}}"
            return str(parameters[key])

        result = re.sub(r"\{\{(.*?)\}\}", replacer, content)

        if missing_keys:
            raise HTTPException(status_code=400, detail=f"Missing parameters: {', '.join(missing_keys)}")
        if extra_keys:
            raise HTTPException(status_code=400, detail=f"Extra parameters provided: {', '.join(extra_keys)}")

        return result

    formatted_content = replace_placeholders(template.template_content, request.parameters)

    llm = ChatOpenAI(model=chatgpt_model, openai_api_key=api_key)
    prompt_template = ChatPromptTemplate.from_template("Make this content more attractive: {content}")
    prompt = prompt_template.format(content=formatted_content)
    response = llm.invoke(prompt)
    enhanced_content = response.content if hasattr(response, "content") else str(response)

    # 🔹 Step 3: Generate Image (if requested)
    image_filename = generate_image(enhanced_content) if request.generate_img else None

    # 🔹 Step 4: Store the processed post
    new_post = TemplatePosts(
        template_title=request.title,
        template_content=enhanced_content,
        template_img=image_filename,
        status="draft_template"
    )
    db.add(new_post)
    db.commit()
    db.refresh(new_post)

    return {
        "original": formatted_content,
        "enhanced": enhanced_content,
        "image_path": image_filename
    }


@app.get("/get_template_posts")
def get_template_posts():
    try:
        db = SessionLocal()
        query = text("SELECT * FROM template_posts")
        result = db.execute(query)
        templates = result.fetchall()
        db.close()

        return {"templates": [dict(row._mapping) for row in templates]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/get_template_post_by_id/{template_id}")
def get_template_post_by_id(template_id: int):
    try:
        db = SessionLocal()
        query = text("SELECT * FROM template_posts WHERE template_id = :template_id")
        result = db.execute(query, {"template_id": template_id})
        template = result.fetchone()
        db.close()

        if template:
            return {"template_post": dict(template._mapping)}  # Convert row to dictionary
        else:
            raise HTTPException(status_code=404, detail="Template post not found")

    except Exception as e:
        db.close()
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/delete_template_post_by_id/{template_id}")
def delete_template_post_by_id(
    template_id: int,
    current_userid: int,  # Passed from the frontend
    db: Session = Depends(get_db)
):
    # Fetch user details based on `current_userid`
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Check if the user has a valid role
    allowed_roles = ["admin", "manager", "user"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Check if the template post exists
    template_post = db.query(TemplatePosts).filter(TemplatePosts.template_id == template_id).first()
    if not template_post:
        raise HTTPException(status_code=404, detail="Template post not found")

    # Delete associated image file
    if template_post.template_img:  # 'template_img' stores the image filename
        image_path = IMAGE_DIR / template_post.template_img
        if image_path.exists():
            os.remove(image_path)  # Delete the file
        else:
            print(f"Warning: Image file {image_path} not found.")

    # Log the deletion action
    log_details = f"{user.name} deleted the template post '{template_post.template_title}'."
    log_entry = Log(
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Template Post Deleted",
        current_userid=user.user_id,
        template_posts_id=template_id,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    # Delete the template post
    db.delete(template_post)
    db.commit()

    return {"message": "Template post and associated image deleted successfully"}

class UpdateTemplatePostRequest(BaseModel):
    template_title: str
    template_content: str
    chatgpt_model: Optional[str] = None
    scheduled_date_time: Optional[datetime] = None
    time_zone: Optional[str] = None
    status: Optional[str] = None
    template_platform: Optional[str] = None
    template_img: Optional[str] = None
    image_url: Optional[str] = None
    posting_for: Optional[str] = None
    # Facebook
    facebook_image_url: Optional[str] = None
    facebook_image_upload: Optional[str] = None
    facebook_video_url: Optional[str] = None

    # Instagram
    insta_image_url: Optional[str] = None
    insta_image_upload: Optional[str] = None
    insta_video_url: Optional[str] = None

    # LinkedIn
    linkedin_image_url: Optional[str] = None
    linkedin_image_upload: Optional[str] = None
    linkedin_video_url: Optional[str] = None
    linkedin_docs: Optional[str] = None

    # Twitter
    twitter_image_url: Optional[str] = None
    twitter_image_upload: Optional[str] = None
    twitter_video_url: Optional[str] = None

    # Platform content fields
    facebook_content: Optional[str] = None
    twitter_content: Optional[str] = None
    insta_content: Optional[str] = None
    linkedin_content: Optional[str] = None
    api_group_ids: Optional[str] = None


@app.put("/update_template_post_by_id/{template_id}")
def update_template_post_by_id(
    template_id: int,
    request: UpdateTemplatePostRequest,
    current_userid: int,  # Passed from the frontend
    db: Session = Depends(get_db)
):
    # Fetch user details based on current_userid
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Check if the user has a valid role
    allowed_roles = ["admin", "manager", "user"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Check if the template post exists
    template_post = db.query(TemplatePosts).filter(TemplatePosts.template_id == template_id).first()
    if not template_post:
        raise HTTPException(status_code=404, detail="Template post not found")

    # Dynamically update all fields from request
    for field, value in request.dict(exclude_unset=True).items():
        setattr(template_post, field, value)

    db.commit()
    db.refresh(template_post)  # Refresh instance after commit

    # Log the update action
    log_details = f"{user.name} updated the template post '{template_post.template_title}'."
    log_entry = Log(
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Template Post Updated",
        current_userid=user.user_id,
        template_posts_id=template_id,
        log_details=log_details
    )

    db.add(log_entry)
    db.commit()

    return {"message": "Template post updated successfully", "template_post": {
            key: getattr(template_post, key)
            for key in request.dict().keys()
    }}


ready_posts = []

async def check_scheduled_posts():
    """Continuously checks for posts ready to be published."""
    global ready_posts
    await asyncio.sleep(300)  # Initial delay
    while True:
        print("🔍 Checking scheduled posts...")

        session = SessionLocal()
        try:
            # Fetch posts that are in 'Schedule Post' status and not posted
            posts = session.query(Post).filter(
                Post.post_status == "Schedule Post",
                Post.posted == False  # Only fetch posts that are NOT posted
            ).all()
            print(f"✅ Found {len(posts)} scheduled posts.")

            ready_posts.clear()

            for post in posts:
                print(f"📝 Checking post ID: {post.postid}")

                try:
                    # Use the given time zone for conversion
                    if post.time_zone is None:
                        post.time_zone = "UTC"  # Default to UTC if not provided

                    source_timezone = pytz.timezone(post.time_zone)
                    ist_timezone = pytz.timezone("Asia/Kolkata")  # Convert to IST for comparison

                    # Ensure `post_schedule_date_time` has a timezone
                    if post.post_schedule_date_time.tzinfo is None:
                        scheduled_time = source_timezone.localize(post.post_schedule_date_time)
                    else:
                        scheduled_time = post.post_schedule_date_time.astimezone(source_timezone)

                    # Convert scheduled time to IST
                    scheduled_time_ist = scheduled_time.astimezone(ist_timezone)

                    # Get current time in IST
                    current_time_ist = datetime.now(ist_timezone)

                    print(f"⏳ Scheduled Time (IST): {scheduled_time_ist}, Current Time (IST): {current_time_ist}")
                    print(f"🌐 Post Scheduled in Country Timezone [{post.time_zone}]: {scheduled_time.strftime('%Y-%m-%d %H:%M:%S %Z%z')}")
                    print(f"🔁 Converted Scheduled Time in IST [Asia/Kolkata]: {scheduled_time_ist.strftime('%Y-%m-%d %H:%M:%S %Z%z')}")
                    print(f"⏰ Current Time in IST [Asia/Kolkata]: {current_time_ist.strftime('%Y-%m-%d %H:%M:%S %Z%z')}")

                    # Check if the scheduled time has passed
                    if scheduled_time_ist <= current_time_ist:
                        message = f"🚀 Post {post.postid} is ready to post!"
                        ready_posts.append(message)

                    else:
                        print(f"⏳ Post {post.postid} is not ready to be posted yet.")
                        continue  # Skip posting logic

                        # # Update the post as 'posted' in the database
                        # post.posted = True
                        # post.post_status = "Posted"
                        # session.commit()
                        # print(f"✅ Post {post.postid} marked as posted!")

                    # Handle the posting platforms and image URLs
                    platforms = [p.strip().lower() for p in post.posting_platform.split(",")]

                    image_urls = []

                    if post.post_img_url:
                        base_url = "https://marketing.aussizzdesk.com/assets/img/post_img/"
                        filenames = [name.strip() for name in post.post_img_url.split(",") if name.strip()]
                        for name in filenames:
                            full_url = f"{base_url}{name}"
                            image_urls.append(full_url)

                    if post.image_url:
                        urls = [url.strip() for url in post.image_url.split(",") if url.strip()]
                        image_urls.extend(urls)

                    # Validate URLs (optional)
                    valid_image_urls = []
                    for url in image_urls:
                        try:
                            response = requests.head(url, timeout=30)
                            if response.status_code < 400:
                                valid_image_urls.append(url)
                            else:
                                print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
                        except Exception as e:
                            print(f"⚠️ Error checking image URL {url}: {e}")

                    print("✅ Final Valid Image URLs:", valid_image_urls)

                    # Track posting results
                    all_success = True
                    platform_results = []

                    for platform in platforms:
                        cleaned_content = clean_post_content(post.post_content)

                        try:
                            if platform == "twitter":
                                result = post_to_twitter(cleaned_content, valid_image_urls)
                            elif platform == "linkedin":
                                result = post_to_linkedin(cleaned_content, valid_image_urls)
                            elif platform == "instagram":
                                result = post_to_instagram(cleaned_content, valid_image_urls)
                            elif platform == "facebook":
                                result = post_to_facebook(cleaned_content, valid_image_urls)
                            else:
                                continue  # Skip unknown platforms

                            platform_results.append(result)

                            if not result or result.get("status") != "success":
                                all_success = False
                                print(f"❌ {platform.capitalize()} post failed: {result.get('message')}")

                        except Exception as e:
                            all_success = False
                            print(f"❌ Exception in posting to {platform}: {str(e)}")
                            platform_results.append({"status": "error", "platform": platform, "message": str(e)})

                    # Evaluate posting success
                    success_count = sum(1 for r in platform_results if r.get("status") == "success")
                    failed_platforms = [r.get("platform") for r in platform_results if r.get("status") != "success"]

                    if success_count == len(platforms):
                        post.posted = True
                        post.post_status = "Posted"
                        print(f"✅ Post {post.postid} marked as Posted.")
                    elif success_count > 0:
                        post.posted = True
                        failed_list = ", ".join(failed_platforms)
                        post.post_status = f"Posting Error: {failed_list}"
                        print(f"⚠ Partial success: Post {post.postid} marked as Posting Error. Failed platforms: {failed_list}")
                    else:
                        post.posted = False
                        failed_list = ", ".join(failed_platforms)
                        post.post_status = f"Posting Error: {failed_list}"
                        print(f"❌ Post {post.postid} marked as Posting Error. All platforms failed: {failed_list}")

                    session.commit()

                except Exception as e:
                    print(f"❌ Error processing Post {post.postid}: {e}")

            print(f"📌 Ready Posts: {ready_posts}")

            # Wait for 30 seconds before checking again
            await asyncio.sleep(300)

        finally:
            session.close()


# @app.on_event("startup")
# async def startup_event():
#     asyncio.create_task(check_scheduled_posts())

@app.get("/scheduled_posts")
def get_scheduled_posts():
    """API to fetch posts ready to post."""
    return {"ready_posts": ready_posts}

@app.get("/")
def root():
    return {"message": "🚀 Scheduled Posts API is running!"}



def clean_post_content(post_content):
    """Cleans HTML content for plain text output with newlines."""

    # Convert HTML entities (e.g., &nbsp;, &#39;) to normal characters
    post_content = html.unescape(post_content)

    # Replace <br><br> or multiple <br>s with a single newline
    post_content = re.sub(r'(<br\s*/?>\s*){2,}', '\n', post_content, flags=re.IGNORECASE)

    # Replace single <br> tags with newline
    post_content = re.sub(r'<br\s*/?>', '\n', post_content, flags=re.IGNORECASE)

    # Replace <p> tags with newlines
    post_content = re.sub(r'</?p[^>]*>', '\n', post_content, flags=re.IGNORECASE)

    # Remove any other HTML tags
    post_content = re.sub(r'<[^>]+>', '', post_content)

    # Normalize multiple newlines into a single newline
    post_content = re.sub(r'\n+', '\n', post_content).strip()

    return post_content



# all linkedin code

  # ACCESS_TOKEN = "AQW2-C6qsXsu2OHxhiAySwIMNCI4AIEA50hQqYYboRHpjuCXGgi8zCcqunqu3FKq3_YoK7BqstiY9ovAhX5XAy_6ihlGFUEwFz7YZYQ2otdn5DtLe9vQbUjyp8DqW19w_SDH-P9XhFnEwRxXiAx9T76ceVpnm-dz-fN0xxEgFg6cEGONlTtwjCM0PKQ4qorPutHkzDkOrlJ5D_7m9vBYlSyz91gEYBHqgtXmeJ7I9L5Zq-F0MWWoheONTlqrrSUuYJwM22DOaSWjZzyMJ9SJdEC2PH3jXJ2lDk0MnR_AF5sDn7HSdXJFbytpaWSmnPq5C4nK7_qD_PTPxmJGYc0KHsCDi7w0NQ"
USERINFO_URL = "https://api.linkedin.com/v2/userinfo"
REGISTER_MEDIA_URL = "https://api.linkedin.com/v2/assets?action=registerUpload"
POST_URL = "https://api.linkedin.com/v2/ugcPosts"

# ✅ Get LinkedIn User ID
def get_user_id():
    response = requests.get(USERINFO_URL, headers=headers)
    data = response.json()
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=data)
    return data.get("sub")  # 'sub' is the unique LinkedIn User ID

# ✅ Upload image to LinkedIn
def upload_image(file_path: str, user_id: str):
    media_register_payload = {
        "registerUploadRequest": {
            "owner": f"urn:li:person:{user_id}",
            "recipes": ["urn:li:digitalmediaRecipe:feedshare-image"],
            "serviceRelationships": [{"relationshipType": "OWNER", "identifier": "urn:li:userGeneratedContent"}]
        }
    }

    response = requests.post(REGISTER_MEDIA_URL, headers=headers, json=media_register_payload)
    if response.status_code != 200:
        raise HTTPException(status_code=response.status_code, detail=response.json())

    upload_data = response.json()
    upload_url = upload_data["value"]["uploadMechanism"]["com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"]["uploadUrl"]
    asset_id = upload_data["value"]["asset"]  # Image ID to use in post

     # ✅ Detect MIME type dynamically
    mime_type, _ = mimetypes.guess_type(file_path)
    if mime_type is None:
        mime_type = "application/octet-stream"  # Default type if unknown


    # Upload image file to LinkedIn
    with open(file_path, "rb") as image_file:
        files = {"file": (file_path.split("/")[-1], image_file, mime_type)}
        upload_response = requests.post(upload_url, files=files)

    if upload_response.status_code != 201:
        raise HTTPException(status_code=upload_response.status_code, detail="Image upload failed")

    return asset_id

# ✅ Post to LinkedIn
@app.post("/pro")
def post_to_linkedin_pro(message: str, image_urls: str = None, video_urls: str = None, document_urls: str = None):
    print(LINKEDIN_ACCESS_TOKEN)
    try:
         # If image_urls is a string, split it by commas; if it's already a list, use it as is
        if isinstance(image_urls, str):
            image_url_list = [url.strip() for url in image_urls.split(",")] if image_urls else []
        elif isinstance(image_urls, list):
            image_url_list = image_urls
        else:
            image_url_list = []


        if isinstance(video_urls, str):
            video_url_list = [url.strip() for url in video_urls.split(",")] if video_urls else []
        elif isinstance(video_urls, list):
            video_url_list = video_urls
        else:
            video_url_list = []


        if isinstance(document_urls, str):
            document_url_list = [url.strip() for url in document_urls.split(",")] if document_urls else []
        elif isinstance(document_urls, list):
            document_url_list = document_urls
        else:
            document_url_list = []


        media_objects = []
        user_id = get_user_id()

        if image_url_list:
            for index, url in enumerate(image_url_list):
                try:
                    asset_urn = upload_image_to_linkedin_profile(url)  # Make sure this function returns an asset_urn
                    if asset_urn:
                        media_objects.append({
                            "status": "READY",
                            "description": {"text": f"Image {index + 1}"},
                            "media": asset_urn,
                            "title": {"text": f"Image {index + 1}"}
                        })
                    else:
                        error_msg = f"❌ Failed to upload image {index + 1} to LinkedIn."
                        print(error_msg)
                        return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}
                except Exception as e:
                    error_msg = f"❌ Exception while uploading image to LinkedIn: {str(e)}"
                    print(error_msg)
                    return { "status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}


        if video_url_list:
            for index, url in enumerate(video_url_list):
                try:
                    asset_urn = upload_Video_to_linkedin_profile(url)  # Make sure this function returns an asset_urn
                    if asset_urn:
                        media_objects.append({
                            "status": "READY",
                            "description": {"text": f"Video {index + 1}"},
                            "media": asset_urn,
                            "title": {"text": f"Video {index + 1}"}
                        })
                    else:
                        error_msg = f"❌ Failed to upload video {index + 1} to LinkedIn."
                        print(error_msg)
                        return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}
                except Exception as e:
                    error_msg = f"❌ Exception while uploading video to LinkedIn: {str(e)}"
                    print(error_msg)
                    return { "status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}


        if document_url_list:
            for index, url in enumerate(document_url_list):
                try:
                    asset_urn = upload_document_to_linkedin_profile(url)
                    if asset_urn:
                        media_objects.append({
                            "status": "READY",
                            "description": {"text": f"Document {index + 1}"},
                            "media": asset_urn,
                            "title": {"text": f"Document {index + 1}"}
                        })
                    else:
                        error_msg = f"❌ Failed to upload document {index + 1} to LinkedIn."
                        print(error_msg)
                        return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}
                except Exception as e:
                    error_msg = f"❌ Exception while uploading document to LinkedIn: {str(e)}"
                    print(error_msg)
                    return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}




        if media_objects:
            if image_url_list :
                post_data = {
                    "author": f"urn:li:person:{user_id}",
                    "lifecycleState": "PUBLISHED",
                    "specificContent": {
                        "com.linkedin.ugc.ShareContent": {
                            "shareCommentary": {"text": message},
                            "shareMediaCategory": "IMAGE",
                            "media": media_objects
                        }
                    },
                    "visibility": {
                        "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
                    }
                }

            elif video_url_list:
                 post_data = {
                "author": f"urn:li:person:{user_id}",
                "lifecycleState": "PUBLISHED",
                "specificContent": {
                    "com.linkedin.ugc.ShareContent": {
                        "shareCommentary": {"text": message},
                        "shareMediaCategory": "VIDEO",
                        "media": media_objects
                    }
                },
                "visibility": {
                    "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
                }
            }
            else:
                post_data = {
                        "author": f"urn:li:person:{user_id}",
                        "lifecycleState": "PUBLISHED",
                        "specificContent": {
                            "com.linkedin.ugc.ShareContent": {
                                "shareCommentary": { "text": message },
                                "shareMediaCategory": "ARTICLE",
                                "media": [{
                                    "status": "READY",
                                    "originalUrl": document_urls,
                                    "title": { "text": "Document Title" },
                                    "description": { "text": "Download this PDF" }
                                }]
                            }
                        },
                        "visibility": {
                            "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
                    }
                }

        else:
            post_data = {
            "author": f"urn:li:person:{user_id}",
            "lifecycleState": "PUBLISHED",
            "specificContent": {
                "com.linkedin.ugc.ShareContent": {
                    "shareCommentary": {"text": message},
                    "shareMediaCategory": "NONE",
                    "media": []
                }
            },
            "visibility": {"com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"}
        }

        response = requests.post(POST_URL, headers=headers, json=post_data)

        if response.status_code == 201:
            print(f"✅ Successfully posted on LinkedIn! Post ID: {response.json().get('id')}")
            return {"status": "success", "platform": "linkedin"}
        else:
            print(f"❌ Failed to post on LinkedIn: {response.json()}")
            return {"status": "error", "platform": "linkedin", "message": response.json()}
    except requests.RequestException as e:
        return {"status": "error", "platform": "linkedin", "message":str(e)}

LINKEDIN_API_URL = "https://api.linkedin.com/v2/ugcPosts"
# ORGANIZATION_URN = "urn:li:organization:106997234"
def upload_image_to_linkedin(image_url: str):
    # Download image bytes
    image_response = requests.get(image_url)
    if image_response.status_code != 200:
        raise HTTPException(status_code=400, detail="Failed to fetch image from URL")

    content_type = image_response.headers.get("Content-Type") or mimetypes.guess_type(image_url)[0]
    image_bytes = image_response.content

    # Register upload with LinkedIn
    register_url = "https://api.linkedin.com/v2/assets?action=registerUpload"
    register_payload = {
        "registerUploadRequest": {
            "owner": ORGANIZATION_URN,
            "recipes": ["urn:li:digitalmediaRecipe:feedshare-image"],
            "serviceRelationships": [{
                "relationshipType": "OWNER",
                "identifier": "urn:li:userGeneratedContent"
            }]
        }
    }

    reg_res = requests.post(register_url, headers=link_headers, json=register_payload)
    if reg_res.status_code != 200:
        raise HTTPException(status_code=reg_res.status_code, detail="Image upload registration failed")

    reg_data = reg_res.json()
    upload_url = reg_data["value"]["uploadMechanism"]["com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"]["uploadUrl"]
    asset_urn = reg_data["value"]["asset"]

    # Upload image to LinkedIn
    upload_res = requests.put(upload_url, headers={"Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}", "Content-Type": content_type}, data=image_bytes)
    if upload_res.status_code not in (200, 201):
        raise HTTPException(status_code=upload_res.status_code, detail="Image upload failed")

    return asset_urn


def upload_Video_to_linkedin(video_url: str):
    user_id = get_user_id()

    # Step 1: Download video content from the URL
    video_response = requests.get(video_url)
    if video_response.status_code != 200:
        raise HTTPException(status_code=400, detail="❌ Failed to fetch video from URL")

    content_type = video_response.headers.get("Content-Type") or mimetypes.guess_type(video_url)[0] or "video/mp4"
    video_bytes = video_response.content

    # Step 2: Register upload with LinkedIn
    register_url = "https://api.linkedin.com/v2/assets?action=registerUpload"
    register_payload = {
        "registerUploadRequest": {
            "owner": ORGANIZATION_URN,
            "recipes": ["urn:li:digitalmediaRecipe:feedshare-video"],
            "serviceRelationships": [{
                "relationshipType": "OWNER",
                "identifier": "urn:li:userGeneratedContent"
            }],
            "supportedUploadMechanism": ["SYNCHRONOUS_UPLOAD"]
        }
    }

    reg_res = requests.post(register_url, headers=link_headers, json=register_payload)
    if reg_res.status_code != 200:
        print("❌ Video upload registration failed:", reg_res.text)
        raise HTTPException(status_code=reg_res.status_code, detail="Video upload registration failed")

    reg_data = reg_res.json()

    try:
        upload_url = reg_data["value"]["uploadMechanism"]["com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"]["uploadUrl"]
        asset_urn = reg_data["value"]["asset"]
    except KeyError as e:
        print("❌ Malformed registration response:", reg_data)
        raise HTTPException(status_code=500, detail=f"Missing key in response: {e}")

    # Step 3: Upload video
    upload_headers = {
        "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
        "Content-Type": content_type,
        "Content-Length": str(len(video_bytes))
    }

    upload_res = requests.put(upload_url, headers=upload_headers, data=video_bytes)
    if upload_res.status_code not in (200, 201):
        print("❌ Video upload failed:", upload_res.text)
        raise HTTPException(status_code=upload_res.status_code, detail="Video upload failed")

    print("✅ Video uploaded successfully. Asset URN:", asset_urn)
    return asset_urn


def upload_image_to_linkedin_profile(image_url: str):
    user_id = get_user_id()
    # Download image bytes
    image_response = requests.get(image_url)
    if image_response.status_code != 200:
        raise HTTPException(status_code=400, detail="Failed to fetch image from URL")

    content_type = image_response.headers.get("Content-Type") or mimetypes.guess_type(image_url)[0]
    image_bytes = image_response.content

    # Register upload with LinkedIn
    register_url = "https://api.linkedin.com/v2/assets?action=registerUpload"
    register_payload = {
        "registerUploadRequest": {
            "owner": f"urn:li:person:{user_id}",
            "recipes": ["urn:li:digitalmediaRecipe:feedshare-image"],
            "serviceRelationships": [{
                "relationshipType": "OWNER",
                "identifier": "urn:li:userGeneratedContent"
            }]
        }
    }

    reg_res = requests.post(register_url, headers=link_headers, json=register_payload)
    if reg_res.status_code != 200:
        raise HTTPException(status_code=reg_res.status_code, detail="Image upload registration failed")

    reg_data = reg_res.json()
    upload_url = reg_data["value"]["uploadMechanism"]["com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"]["uploadUrl"]
    asset_urn = reg_data["value"]["asset"]

    # Upload image to LinkedIn
    upload_res = requests.put(upload_url, headers={"Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}", "Content-Type": content_type}, data=image_bytes)
    if upload_res.status_code not in (200, 201):
        raise HTTPException(status_code=upload_res.status_code, detail="Image upload failed")

    return asset_urn



def upload_document_to_linkedin_profile(document_url: str):
    user_id = get_user_id()

    # Download the document
    doc_response = requests.get(document_url)
    if doc_response.status_code != 200:
        raise Exception("Failed to fetch document")

    document_bytes = doc_response.content
    mime_type = doc_response.headers.get("Content-Type", "application/pdf")

    # Step 1: Initialize document upload
    headers = {
        "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
        "Content-Type": "application/json",
        "LinkedIn-Version": "202505"  # Using the latest version
    }

    payload = {
        "initializeUploadRequest": {
            "owner": f"urn:li:person:{user_id}"
        }
    }

    init_url = "https://api.linkedin.com/rest/documents?action=initializeUpload"
    init_res = requests.post(init_url, headers=headers, json=payload)

    if init_res.status_code != 200:
        print("Document upload init failed:", init_res.text)
        raise Exception(f"Init failed: {init_res.text}")

    init_data = init_res.json()
    upload_url = init_data["value"]["uploadUrl"]
    document_urn = init_data["value"]["document"]

    # Step 2: Upload the document
    upload_headers = {
        "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
        "Content-Type": mime_type
    }

    upload_res = requests.put(upload_url, headers=upload_headers, data=document_bytes)
    if upload_res.status_code not in (200, 201):
        print("Upload failed:", upload_res.text)
        raise Exception("Document upload failed")

    return document_urn



def upload_document_to_linkedin(document_url: str):
    user_id = get_user_id()

    # Download the document
    doc_response = requests.get(document_url)
    if doc_response.status_code != 200:
        raise Exception("Failed to fetch document")

    document_bytes = doc_response.content
    mime_type = doc_response.headers.get("Content-Type", "application/pdf")

    # Step 1: Initialize document upload
    headers = {
        "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
        "Content-Type": "application/json",
        "LinkedIn-Version": "202505"  # Using the latest version
    }

    payload = {
        "initializeUploadRequest": {
            "owner": ORGANIZATION_URN
        }
    }

    init_url = "https://api.linkedin.com/rest/documents?action=initializeUpload"
    init_res = requests.post(init_url, headers=headers, json=payload)

    if init_res.status_code != 200:
        print("Document upload init failed:", init_res.text)
        raise Exception(f"Init failed: {init_res.text}")

    init_data = init_res.json()
    upload_url = init_data["value"]["uploadUrl"]
    document_urn = init_data["value"]["document"]

    # Step 2: Upload the document
    upload_headers = {
        "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
        "Content-Type": mime_type
    }

    upload_res = requests.put(upload_url, headers=upload_headers, data=document_bytes)
    if upload_res.status_code not in (200, 201):
        print("Upload failed:", upload_res.text)
        raise Exception("Document upload failed")

    return document_urn


def upload_Video_to_linkedin_profile(video_url: str):
    user_id = get_user_id()

    # Step 1: Download video content from the URL
    video_response = requests.get(video_url)
    if video_response.status_code != 200:
        raise HTTPException(status_code=400, detail="❌ Failed to fetch video from URL")

    content_type = video_response.headers.get("Content-Type") or mimetypes.guess_type(video_url)[0] or "video/mp4"
    video_bytes = video_response.content

    # Step 2: Register upload with LinkedIn
    register_url = "https://api.linkedin.com/v2/assets?action=registerUpload"
    register_payload = {
        "registerUploadRequest": {
            "owner": f"urn:li:person:{user_id}",
            "recipes": ["urn:li:digitalmediaRecipe:feedshare-video"],
            "serviceRelationships": [{
                "relationshipType": "OWNER",
                "identifier": "urn:li:userGeneratedContent"
            }],
            "supportedUploadMechanism": ["SYNCHRONOUS_UPLOAD"]
        }
    }

    reg_res = requests.post(register_url, headers=link_headers, json=register_payload)
    if reg_res.status_code != 200:
        print("❌ Video upload registration failed:", reg_res.text)
        raise HTTPException(status_code=reg_res.status_code, detail="Video upload registration failed")

    reg_data = reg_res.json()

    try:
        upload_url = reg_data["value"]["uploadMechanism"]["com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"]["uploadUrl"]
        asset_urn = reg_data["value"]["asset"]
    except KeyError as e:
        print("❌ Malformed registration response:", reg_data)
        raise HTTPException(status_code=500, detail=f"Missing key in response: {e}")

    # Step 3: Upload video
    upload_headers = {
        "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
        "Content-Type": content_type,
        "Content-Length": str(len(video_bytes))
    }

    upload_res = requests.put(upload_url, headers=upload_headers, data=video_bytes)
    if upload_res.status_code not in (200, 201):
        print("❌ Video upload failed:", upload_res.text)
        raise HTTPException(status_code=upload_res.status_code, detail="Video upload failed")

    print("✅ Video uploaded successfully. Asset URN:", asset_urn)
    return asset_urn


@app.post("/post-to-linkedin")
def post_to_linkedin(message: str, image_urls: str = None, video_urls: str = None, document_urls: str = None):
    # If image_urls is a string, split it by commas; if it's already a list, use it as is
    if isinstance(image_urls, str):
        image_url_list = [url.strip() for url in image_urls.split(",")] if image_urls else []
    elif isinstance(image_urls, list):
        image_url_list = image_urls
    else:
        image_url_list = []


    if isinstance(video_urls, str):
        video_url_list = [url.strip() for url in video_urls.split(",")] if video_urls else []
    elif isinstance(video_urls, list):
        video_url_list = video_urls
    else:
        video_url_list = []


    if isinstance(document_urls, str):
        document_url_list = [url.strip() for url in document_urls.split(",")] if document_urls else []
    elif isinstance(document_urls, list):
        document_url_list = document_urls
    else:
        document_url_list = []



    media_objects = []

    if image_url_list:
        for index, url in enumerate(image_url_list):
            try:
                asset_urn = upload_image_to_linkedin(url)  # Make sure this function returns an asset_urn
                if asset_urn:
                    media_objects.append({
                        "status": "READY",
                        "description": {"text": f"Image {index + 1}"},
                        "media": asset_urn,
                        "title": {"text": f"Image {index + 1}"}
                    })
                else:
                    error_msg = f"❌ Failed to upload image {index + 1} to LinkedIn."
                    print(error_msg)
                    return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}
            except Exception as e:
                error_msg = f"❌ Exception while uploading image to LinkedIn: {str(e)}"
                print(error_msg)
                return { "status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}



    if video_url_list:
            for index, url in enumerate(video_url_list):
                try:
                    asset_urn = upload_Video_to_linkedin(url)  # Make sure this function returns an asset_urn
                    if asset_urn:
                        media_objects.append({
                            "status": "READY",
                            "description": {"text": f"Video {index + 1}"},
                            "media": asset_urn,
                            "title": {"text": f"Video {index + 1}"}
                        })
                    else:
                        error_msg = f"❌ Failed to upload video {index + 1} to LinkedIn."
                        print(error_msg)
                        return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}
                except Exception as e:
                    error_msg = f"❌ Exception while uploading video to LinkedIn: {str(e)}"
                    print(error_msg)
                    return { "status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}


    if document_url_list:
                for index, url in enumerate(document_url_list):
                    try:
                        asset_urn = upload_document_to_linkedin(url)
                        if asset_urn:
                            media_objects.append({
                                "status": "READY",
                                "description": {"text": f"Document {index + 1}"},
                                "media": asset_urn,
                                "title": {"text": f"Document {index + 1}"}
                            })
                        else:
                            error_msg = f"❌ Failed to upload document {index + 1} to LinkedIn."
                            print(error_msg)
                            return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}
                    except Exception as e:
                        error_msg = f"❌ Exception while uploading document to LinkedIn: {str(e)}"
                        print(error_msg)
                        return {"status": "error", "platform": "linkedin", "status_code": 500, "detail": error_msg}


    if media_objects:
        if image_url_list:
            payload = {
                "author": ORGANIZATION_URN,
                "lifecycleState": "PUBLISHED",
                "specificContent": {
                    "com.linkedin.ugc.ShareContent": {
                        "shareCommentary": {"text": message},
                        "shareMediaCategory": "IMAGE",
                        "media": media_objects
                    }
                },
                "visibility": {
                    "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
                }
            }
        elif video_url_list :
            payload = {
                "author": ORGANIZATION_URN,
                "lifecycleState": "PUBLISHED",
                "specificContent": {
                    "com.linkedin.ugc.ShareContent": {
                        "shareCommentary": {"text": message},
                        "shareMediaCategory": "VIDEO",
                        "media": media_objects
                    }
                },
                "visibility": {
                    "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
                }
            }
        else:
            payload = {
                        "author":ORGANIZATION_URN,
                        "lifecycleState": "PUBLISHED",
                        "specificContent": {
                            "com.linkedin.ugc.ShareContent": {
                                "shareCommentary": { "text": message },
                                "shareMediaCategory": "ARTICLE",
                                "media": [{
                                    "status": "READY",
                                    "originalUrl": document_urls,
                                    "title": { "text": "Document Title" },
                                    "description": { "text": "Download this PDF" }
                                }]
                            }
                        },
                        "visibility": {
                            "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
                    }
                }
    else:
        payload = {
            "author": ORGANIZATION_URN,
            "lifecycleState": "PUBLISHED",
            "specificContent": {
                "com.linkedin.ugc.ShareContent": {
                    "shareCommentary": {"text": message},
                    "shareMediaCategory": "NONE"
                }
            },
            "visibility": {
                "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"
            }
        }

    # Try posting to LinkedIn
    try:
        response = requests.post(LINKEDIN_API_URL, headers=link_headers, json=payload)
        if response.status_code == 201:
            print(f"✅ Successfully posted on LinkedIn! Post ID: {response.json().get('id')}")
            return {"status": "success", "platform": "linkedin"}
        else:
            print(f"❌ Failed to post on LinkedIn: {response.json()}")
            return {
                "status": "error",
                "platform": "linkedin",
                "status_code": response.status_code,
                "message": response.json()
            }
    except requests.RequestException as e:
        print(f"❌ Request failed while posting to LinkedIn: {e}")
        return {
            "status": "error",
            "platform": "linkedin",
            "status_code": 500,
            "message": str(e)
        }


# ✅ Twitter Posting
# ✅ Twitter API Credentials

# global TWITTER_ACCESS_TOKEN, CONSUMER_KEY, CONSUMER_SECRET, ACCESS_SECRET
# TWITTER_ACCESS_TOKEN = GLOBAL_VARS.get("TWITTER_ACCESS_TOKEN", "")
# ACCESS_SECRET = GLOBAL_VARS.get("TWITTER_ACCESS_SECRET", "")
# CONSUMER_SECRET = GLOBAL_VARS.get("TWITTER_CUSTOMER_SECRET", "")
# CONSUMER_KEY = GLOBAL_VARS.get("TWITTER_CUSTOMER_KEY", "")


# ✅ Logger for Debugging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)


# CONSUMER_KEY ="g6pZaWpwIJ2I5VOsWM59hbNSN"
# CONSUMER_SECRET ="1AbPCkFp0SjDQeiq3J1aXM8pF5jSq0lPdQfWrDkNz6vKhVUQRm"
# TWITTER_ACCESS_TOKEN ="1529746719600173057-rvnDLJVmdQQhKDBpWsz4U2wEPcOpcL"
# ACCESS_SECRET="0Zy3JqXXGJDIBzLFWLjWJILIYkGAoClEqTrjOCdeCaWjD"


# ✅ Post a Tweet (Text Only)
@app.post("/post_to_twitter_test")
def post_to_twitter(message: str, image_url: str = None, video_url: str = None):
    try:
        logger.info(f"Posting tweet: {message}")

        # 🔹 If an image URL is provided, download the image and upload it to Twitter
        media_id = None
        if image_url:
            # Download the image from the public URL
            response = requests.get(image_url)
            if response.status_code == 200:
                image_data = response.content
                # Upload the image using Tweepy
                media = api.media_upload(filename="image.jpg", file=io.BytesIO(image_data))
                media_id = media.media_id
                logger.info(f"Image uploaded successfully. Media ID: {media_id}")
            else:
                logger.error(f"❌ Failed to download image from URL: {image_url}")
                raise HTTPException(status_code=400, detail="Failed to download image from URL.")


        media_id = None
        if video_url:
            # Download the video from the public URL
            response = requests.get(video_url)
            if response.status_code == 200:
                video_data = response.content
                # Upload the video using Tweepy (Note: This will be a larger payload)
                media = api.media_upload(filename="video.mp4", file=io.BytesIO(video_data), media_category='tweet_video')
                media_id = media.media_id
                logger.info(f"Video uploaded successfully. Media ID: {media_id}")
            else:
                logger.error(f"❌ Failed to download video from URL: {video_url}")
                raise HTTPException(status_code=400, detail="Failed to download video from URL.")


        # 🔹 Post tweet with or without image
        if media_id:
            response = client.create_tweet(text=message, media_ids=[media_id])
        else:
            response = client.create_tweet(text=message)

        # 🔹 Check response
        if response and response.data:
            tweet_id = response.data.get("id")
            logger.info(f"✅ Tweet posted successfully! ID: {tweet_id}")
            return {"message": "Tweet posted successfully!", "tweet_id": tweet_id}
        else:
            logger.error(f"❌ Unexpected response format: {response}")
            raise HTTPException(status_code=500, detail="Unexpected response from Twitter API")

    except tweepy.TweepyException as e:
        logger.error(f"❌ Twitter API error: {str(e)}")
        raise HTTPException(status_code=400, detail=f"Twitter API error: {str(e)}")

    except Exception as e: 
        logger.error(f"❌ General error: {str(e)}")
        raise HTTPException(status_code=500, detail="Internal server error")


# ✅ Facebook Posting

# PAGE_ID = "646872398499337"
# FACBOOK_ACCESS_TOKEN = "EAAG80uRj4lIBOZCR0u25ZC0qCSiuMyj85oZBB43dJbp9jCSlj6hj5vNb3j0eDPqBNgFKganAygp2sHCWCsO1OsBZAUq8S9uZBYJ4sTPvNpWiuQarUZBtNtcY05AyIVE5h2podAYGbtVZCDukwxQMAQJ8o87ubX6ZBxTZB4sHi6PkpRUzmBZCZCDzDWgzt8dgyK5LhbP"
@app.post("/post_to_facebook")
def post_to_facebook(message, post_img_url=None, video_urls=None):
    image_urls = []
    video_url_list = []

    if post_img_url:
        print(f"📝 Raw post_img_url: {post_img_url}")

        # ✅ Make sure post_img_url is treated as a list of URLs (even if it's already a list)
        if isinstance(post_img_url, list):
            filenames = [url.strip() for url in post_img_url if url.strip()]
        elif isinstance(post_img_url, str):
            filenames = [url.strip() for url in post_img_url.split(',') if url.strip()]
        else:
            filenames = []

        for filename in filenames:
            # 🔧 Build full path only for relative/local filenames
            if "http://" in filename or "https://" in filename:
                image_path = filename
            else:
                image_path = f"https://marketing.aussizzdesk.com/assets/img/post_img/{os.path.basename(filename)}"

            # ✅ Check if image is accessible
            try:
                response = requests.head(image_path, timeout=30)
                if response.status_code < 400:
                    image_urls.append(image_path)
                else:
                    print(f"⚠️ Image not accessible: {image_path}")
            except Exception as e:
                print(f"⚠️ Failed to validate image URL {image_path}: {e}")


    if video_urls:
        if isinstance(video_urls, str):
            video_url_list = [url.strip() for url in video_urls.split(",")] if video_urls else []
        elif isinstance(video_urls, list):
            video_url_list = video_urls
        else:
            video_url_list = []

    # ✅ Now send the message with the image URLs
    try:
        attached_media = []
        if image_urls:
            for url in image_urls:
                upload_url = f"https://graph.facebook.com/v22.0/{PAGE_ID}/photos"
                payload = {
                    "url": url,
                    "published": "false",
                    "access_token": FACBOOK_ACCESS_TOKEN
                }
                upload_response = requests.post(upload_url, data=payload)
                upload_data = upload_response.json()

                if "id" in upload_data:
                    attached_media.append({"media_fbid": upload_data["id"]})
                else:
                    print(f"❌ Failed to upload image: {url}")
                    print(upload_data)
                    return {"status": "error", "platform": "facebook", "status_code": upload_response.status_code, "detail": upload_data}

        # ✅ Loop through video URLs and upload them
        if video_url_list:
            for url in video_url_list:
                print('video url ', url)
                upload_url = f"https://graph.facebook.com/v12.0/{PAGE_ID}/videos"
                payload = {
                    "file_url": url,  # Correctly use the individual video URL here
                    "description": message,
                    "access_token": FACBOOK_ACCESS_TOKEN
                }



                # API call to upload video
                upload_response = requests.post(upload_url, data=payload)
                upload_data = upload_response.json()

                if "id" in upload_data:
                    print(f"✅ Successfully posted video. Video ID: {upload_data['id']}")
                    attached_media.append({"media_fbid": upload_data["id"]})
                else:
                    print(f"❌ Failed to upload video: {url}")
                    print(upload_data)
                    return {
                        "status": "error",
                        "platform": "facebook",
                        "status_code": upload_response.status_code,
                        "detail": upload_data
                    }

        # ✅ Post the actual message and attached media
        post_url = f"https://graph.facebook.com/v22.0/{PAGE_ID}/feed"
        post_payload = {
            "message": message,
            "access_token": FACBOOK_ACCESS_TOKEN
        }

        for idx, media in enumerate(attached_media):
            post_payload[f"attached_media[{idx}]"] = str(media)

        response = requests.post(post_url, data=post_payload)
        result = response.json()

        if "error" in result:
            print(f"❌ Facebook error: {result['error']['message']}")
            return {"status": "error", "platform": "facebook", "status_code": response.status_code, "message": result['error']['message']}
        else:
            print(f"✅ Successfully posted on Facebook! Post ID: {result.get('id')}")
            return {"status": "success", "platform": "facebook"}

    except requests.RequestException as e:
        print(f"❌ Error posting on Facebook: {str(e)}")
        return {"status": "error", "platform": "facebook", "status_code": 500, "message": str(e)}



# ✅ Instagram Posting (Two-Step Process)
# INSTAGRAM_BUSINESS_ID = "17841473157601737"
# INSTAGRAM_ACCESS_TOKEN = "EAAHkkHtc0ZA4BO618YirwfkFveTUM2mBKnwk0clQSjSSn8OpDpnsNkCOzatCZCzpLx0MHKflZBCs6kbdxBljsqgnBb5XiarFNPtoGdXXhjDoHsh1qpZBoqzAxtPYeC21Hv5VbX0qcDeKQKWlhLR27JJBwTYYYWYREM3A5d8xms0qYB7wSaNRZCrgN"

# def post_to_instagram(message, image_urls):
#     try:
#         INSTAGRAM_MEDIA_URL = f"https://graph.facebook.com/v22.0/{INSTAGRAM_BUSINESS_ID}/media"
#         INSTAGRAM_PUBLISH_URL = f"https://graph.facebook.com/v22.0/{INSTAGRAM_BUSINESS_ID}/media_publish"

#         creation_ids = []

#         # ✅ Normalize image_urls: convert to list if it's a comma-separated string
#         if isinstance(image_urls, str):
#             image_urls = [url.strip() for url in image_urls.split(',') if url.strip()]
#         elif isinstance(image_urls, list):
#             image_urls = [url.strip() for url in image_urls if url.strip()]
#         else:
#             print("❌ Invalid image_urls format")
#             return

#         if not (2 <= len(image_urls) <= 10):
#             print(f"❌ Instagram carousel requires 2 to 10 images. Provided: {len(image_urls)}")
#             return

#         # ✅ Step 1: Upload each image as carousel item
#         for url in image_urls:
#             media_payload = {
#                 "image_url": url,
#                 "is_carousel_item": "true",
#                 "access_token": INSTAGRAM_ACCESS_TOKEN
#             }

#             media_response = requests.post(INSTAGRAM_MEDIA_URL, data=media_payload)
#             media_data = media_response.json()
#             print(f"📤 Image Upload Result: {media_data}")

#             if "id" in media_data:
#                 creation_ids.append(media_data["id"])
#             else:
#                 print(f"❌ Failed to upload image: {url}")
#                 return

#         # ✅ Step 2: Create carousel container
#         carousel_payload = {
#             "media_type": "CAROUSEL",
#             "caption": message,
#             "children": ",".join(creation_ids),
#             "access_token": INSTAGRAM_ACCESS_TOKEN
#         }

#         carousel_response = requests.post(INSTAGRAM_MEDIA_URL, data=carousel_payload)
#         carousel_data = carousel_response.json()
#         print(f"📦 Carousel Container Result: {carousel_data}")

#         if "id" not in carousel_data:
#             print(f"❌ Failed to create carousel container.")
#             return

#         container_id = carousel_data["id"]

#         # ✅ Step 3: Publish the carousel
#         publish_payload = {
#             "creation_id": container_id,
#             "access_token": INSTAGRAM_ACCESS_TOKEN
#         }

#         publish_response = requests.post(INSTAGRAM_PUBLISH_URL, data=publish_payload)
#         publish_data = publish_response.json()
#         print(f"✅ Publish Response: {publish_data}")

#         if "id" in publish_data:
#             print(f"✅ Successfully posted carousel to Instagram! Post ID: {publish_data['id']}")
#         else:
#             print(f"❌ Failed to publish carousel: {publish_data}")

#     except requests.RequestException as e:
#         print(f"❌ Exception while posting to Instagram: {str(e)}")


@app.post("/post_to_instagram")
def post_to_instagram(message, image_urls , video_urls):
    try:
        INSTAGRAM_MEDIA_URL = f"https://graph.facebook.com/v22.0/{INSTAGRAM_BUSINESS_ID}/media"
        INSTAGRAM_PUBLISH_URL = f"https://graph.facebook.com/v22.0/{INSTAGRAM_BUSINESS_ID}/media_publish"

        # ✅ Normalize image_urls: convert to list if it's a comma-separated string
        if isinstance(image_urls, str):
            image_urls = [url.strip() for url in image_urls.split(',') if url.strip()]
        elif isinstance(image_urls, list):
            image_urls = [url.strip() for url in image_urls if url.strip()]
        else:
            print("❌ Invalid image_urls format")
            return {"status": "error", "platform": "instagram", "status_code": 400}

        if len(image_urls) == 0:
            print("❌ No images provided")
            return {"status": "error", "platform": "instagram", "status_code": 400}

        # 🔁 Multiple Images - Carousel Flow
        if len(image_urls) > 1:
            if not (2 <= len(image_urls) <= 10):
                print(f"❌ Instagram carousel requires 2 to 10 images. Provided: {len(image_urls)}")
                return {"status": "error", "platform": "instagram", "status_code": 400}

            creation_ids = []
            for url in image_urls:
                media_payload = {
                    "image_url": url,
                    "is_carousel_item": "true",
                    "access_token": INSTAGRAM_ACCESS_TOKEN
                }
                media_response = requests.post(INSTAGRAM_MEDIA_URL, data=media_payload)
                media_data = media_response.json()
                print(f"📤 Image Upload Result: {media_data}")

                if "id" in media_data:
                    creation_ids.append(media_data["id"])
                else:
                    return {
                        "status": "error", "platform": "instagram",
                        "status_code": media_response.status_code,
                        "detail": media_data
                    }

            carousel_payload = {
                "media_type": "CAROUSEL",
                "caption": message,
                "children": ",".join(creation_ids),
                "access_token": INSTAGRAM_ACCESS_TOKEN
            }

            carousel_response = requests.post(INSTAGRAM_MEDIA_URL, data=carousel_payload)
            carousel_data = carousel_response.json()
            print(f"📦 Carousel Container Result: {carousel_data}")

            if "id" not in carousel_data:
                return {
                    "status": "error", "platform": "instagram",
                    "status_code": carousel_response.status_code,
                    "detail": carousel_data
                }

            container_id = carousel_data["id"]

        # 🖼️ Single Image Flow
        else:
            media_payload = {
                "image_url": image_urls[0],
                "caption": message,
                "access_token": INSTAGRAM_ACCESS_TOKEN
            }

            media_response = requests.post(INSTAGRAM_MEDIA_URL, data=media_payload)
            media_data = media_response.json()
            print(f"📤 Single Image Upload Result: {media_data}")

            if "id" not in media_data:
                return {
                    "status": "error", "platform": "instagram",
                    "status_code": media_response.status_code,
                    "detail": media_data
                }

            container_id = media_data["id"]

        # ✅ Publish Post
        publish_payload = {
            "creation_id": container_id,
            "access_token": INSTAGRAM_ACCESS_TOKEN
        }

        publish_response = requests.post(INSTAGRAM_PUBLISH_URL, data=publish_payload)
        publish_data = publish_response.json()
        print(f"✅ Publish Response: {publish_data}")

        if "id" in publish_data:
            print(f"✅ Successfully posted on Instagram! Post ID: {publish_data['id']}")
            return {"status": "success", "platform": "instagram"}
        else:
            return {
                "status": "error", "platform": "instagram",
                "status_code": publish_response.status_code,
                "message": publish_data
            }

    except requests.RequestException as e:
        return {"status": "error", "platform": "instagram", "status_code": 500, "message": str(e)}



@app.post("/post_video_to_instagram")
def post_video_to_instagram(message: str, video_url: str):
    try:
        media_create_url = f"https://graph.facebook.com/v18.0/{INSTAGRAM_BUSINESS_ID}/media"
        media_publish_url = f"https://graph.facebook.com/v18.0/{INSTAGRAM_BUSINESS_ID}/media_publish"

        # Step 1: Create the Reels container
        create_payload = {
            "video_url": video_url,
            "caption": message,
            "media_type": "REELS",
            "access_token": INSTAGRAM_ACCESS_TOKEN
        }
        create_res = requests.post(media_create_url, data=create_payload)
        create_data = create_res.json()
        print("🎥 Upload response:", create_data)

        if "id" not in create_data:
            return {
                "status": "error",
                "platform": "instagram",
                "detail": create_data
            }

        container_id = create_data["id"]

        # Step 2: Poll for video processing completion
        status_url = f"https://graph.facebook.com/v18.0/{container_id}?fields=status_code&access_token={INSTAGRAM_ACCESS_TOKEN}"
        for i in range(12):  # Try for ~1 minute (12 × 5s)
            time.sleep(5)
            status_res = requests.get(status_url)
            status_data = status_res.json()
            print(f"⏳ Poll attempt {i+1}: {status_data}")

            if status_data.get("status_code") == "FINISHED":
                break
            elif status_data.get("status_code") == "ERROR":
                return {
                    "status": "error",
                    "platform": "instagram",
                    "message": "Instagram failed to process video.",
                    "detail": status_data
                }

            if i == 11:  # Last attempt
                return {
                    "status": "error",
                    "platform": "instagram",
                    "message": "Timeout: Video is still processing.",
                    "detail": status_data
                }

        # Step 3: Publish the video
        publish_payload = {
            "creation_id": container_id,
            "access_token": INSTAGRAM_ACCESS_TOKEN
        }
        publish_res = requests.post(media_publish_url, data=publish_payload)
        publish_data = publish_res.json()
        print("✅ Publish response:", publish_data)

        if "id" in publish_data:
            return {
                "status": "success",
                "platform": "instagram",
                "post_id": publish_data["id"]
            }
        else:
            return {
                "status": "error",
                "platform": "instagram",
                "detail": publish_data
            }

    except Exception as e:
        return {
            "status": "error",
            "platform": "instagram",
            "message": str(e)
        }



class APICred(Base):
    __tablename__ = "api_cred"

    parameter_id = Column(Integer, primary_key=True, index=True)
    parameter = Column(String, unique=True, nullable=False)
    param_value = Column(String, nullable=False)

# Request model
class UpdateCredRequest(BaseModel):
    parameter: str
    param_value: str


SECRET_KEY = os.getenv("SECRET_KEY")
cipher_suite = Fernet(SECRET_KEY)

def encrypt_value(value: str) -> str:
    """Encrypt the given value using Fernet."""
    return cipher_suite.encrypt(value.encode()).decode()


# def refresh_global_services():
#     global GLOBAL_VARS
#     global INSTAGRAM_ACCESS_TOKEN, INSTAGRAM_BUSINESS_ID, PAGE_ID, FACBOOK_ACCESS_TOKEN
#     global OPEN_AI_ACCESS_TOKEN, LINKEDIN_ACCESS_TOKEN, SENDER_EMAIL, LINKEDIN_PAGE_ID, ORGANIZATION_URN
#     global ses_client, headers, client, api, openai_api_key, api_key, llm

#     # Facebook
#     PAGE_ID = GLOBAL_VARS.get("FACEBOOK_PAGE_ID", "")
#     FACBOOK_ACCESS_TOKEN = GLOBAL_VARS.get("FACEBOOK_ACCESS_TOKEN", "")
#     print("Page_Id", PAGE_ID)
#     # Instagram
#     INSTAGRAM_BUSINESS_ID = GLOBAL_VARS.get("INSTAGRAM_PAGE_ID", "")
#     INSTAGRAM_ACCESS_TOKEN = GLOBAL_VARS.get("INSTAGRAM_ACCESS_TOKEN", "")

#     # OpenAI
#     OPEN_AI_ACCESS_TOKEN = GLOBAL_VARS.get("OPEN_AI_ACCESS_TOKEN", "")
#     openai_api_key = OPEN_AI_ACCESS_TOKEN
#     api_key = OPEN_AI_ACCESS_TOKEN
#     llm = ChatOpenAI(api_key=api_key)

#     # LinkedIn
#     LINKEDIN_ACCESS_TOKEN = GLOBAL_VARS.get("LINKEDIN_ACCESS_TOKEN", "")
#     LINKEDIN_PAGE_ID = GLOBAL_VARS.get("LINKEDIN_PAGE_ID", "")
#     ORGANIZATION_URN = f"urn:li:organization:{LINKEDIN_PAGE_ID}"
#     headers = {
#         "Authorization": f"Bearer {LINKEDIN_ACCESS_TOKEN}",
#         "Content-Type": "application/json",
#         "X-Restli-Protocol-Version": "2.0.0"
#     }

#     # Twitter
#     CONSUMER_KEY = GLOBAL_VARS.get("TWITTER_CUSTOMER_KEY", "")
#     CONSUMER_SECRET = GLOBAL_VARS.get("TWITTER_CUSTOMER_SECRET", "")
#     TWITTER_ACCESS_TOKEN = GLOBAL_VARS.get("TWITTER_ACCESS_TOKEN", "")
#     ACCESS_SECRET = GLOBAL_VARS.get("TWITTER_ACCESS_SECRET", "")

#     auth = tweepy.OAuthHandler(CONSUMER_KEY, CONSUMER_SECRET)
#     auth.set_access_token(TWITTER_ACCESS_TOKEN, ACCESS_SECRET)
#     api = tweepy.API(auth, wait_on_rate_limit=True)

#     client = tweepy.Client(
#         consumer_key=CONSUMER_KEY,
#         consumer_secret=CONSUMER_SECRET,
#         access_token=TWITTER_ACCESS_TOKEN,
#         access_token_secret=ACCESS_SECRET
#     )

#     # AWS
#     AWS_ACCESS_KEY_ID = GLOBAL_VARS.get("AWS_ACCESS_KEY_ID", "")
#     AWS_SECRET_ACCESS_KEY = GLOBAL_VARS.get("AWS_SECRET_ACCESS_KEY", "")
#     SENDER_EMAIL = GLOBAL_VARS.get("SENDER_EMAIL", "")
#     AWS_REGION = GLOBAL_VARS.get("AWS_REGION", "")

#     ses_client = boto3.client(
#         "ses",
#         aws_access_key_id=AWS_ACCESS_KEY_ID,
#         aws_secret_access_key=AWS_SECRET_ACCESS_KEY,
#         region_name=AWS_REGION
#     )



@app.put("/update_api_cred")
def update_api_cred(request: UpdateCredRequest,current_userid: int,db: Session = Depends(get_db)):

    # Fetch user details based on current_userid
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Check if the user has a valid role
    allowed_roles = ["admin"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    # Check if parameter exists in the database
    api_cred = db.query(APICred).filter(APICred.parameter == request.parameter).first()

    if not api_cred:
        raise HTTPException(status_code=404, detail="Parameter not found")

    # Encrypt the new value using Fernet
    encrypted_value = encrypt_value(request.param_value)

    # Update the database
    api_cred.param_value = encrypted_value
    db.commit()

        # ✅ Add log entry with proper message
    log_entry = Log(
        log_details=f"{user.name} has updated API credential for {request.parameter}",
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Update API Credential",
        current_userid=current_userid,
        api_cred=request.parameter  # Optional: mask if needed
    )
    db.refresh(api_cred)
    db.add(log_entry)
    db.commit()
    # ✅ Refresh global variable store from DB
    load_api_credentials(db)

    return {"message": "API credential updated successfully"}



# Load secret key from environment variable
SECRET_KEY = os.getenv("SECRET_KEY")
if not SECRET_KEY:
    raise ValueError("SECRET_KEY environment variable is not set")

cipher_suite = Fernet(SECRET_KEY)

def decrypt_value(encrypted_value: str) -> str:
    """Decrypt the given encrypted value using Fernet."""
    try:
        return cipher_suite.decrypt(encrypted_value.encode()).decode()
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Decryption failed: {str(e)}")

@app.get("/get_api_cred1")
def get_api_cred(db: Session = Depends(get_db)):
    """Retrieve all API credentials with decrypted param_value."""
    api_creds = db.query(APICred).all()

    if not api_creds:
        raise HTTPException(status_code=404, detail="No API credentials found")

    # Decrypt the param_value for each record
    response = []
    for cred in api_creds:
        response.append({
            "id": cred.parameter_id,
            "parameter": cred.parameter,
            "decrypted_value": decrypt_value(cred.param_value)
        })

    return {"api_credentials": response}



@app.post("/access_token")
def generate_access_token(current_userid: int, db: Session = Depends(get_db)):

    # Fetch user details based on current_userid
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    # Check if the user has a valid role
    allowed_roles = ["admin"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")
    # Check if 'access_token' exists in api_cred table
    api_cred_entry = db.query(APICred).filter(APICred.parameter == "access_token").first()

    if not api_cred_entry:
        raise HTTPException(status_code=404, detail="access_token field not found in api_cred table")

    # Generate a random secret key of length 10
    random_secret_key = ''.join(random.choices(string.ascii_letters + string.digits, k=10))

    # Encrypt the secret key
    encrypted_secret_key = cipher_suite.encrypt(random_secret_key.encode()).decode()

    # Update the param_value field in the database
    api_cred_entry.param_value = encrypted_secret_key
    db.commit()

    # Decrypt the stored secret key
    decrypted_secret_key = cipher_suite.decrypt(encrypted_secret_key.encode()).decode()

    # ✅ Add log entry
    log_entry = Log(
        log_details=f"{user.name} has generated a new access token.",
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Generate Access Token",
        current_userid=current_userid,
        api_cred = "Access Token"  # Logging raw (decrypted) token; mask if sensitive
    )
    db.add(log_entry)
    db.commit()

    return {
        "message": "Access token generated and stored successfully.",
        "decrypted_token": decrypted_secret_key
    }



@app.get("/get_posts_post_status")
def get_scheduled_posts(db: Session = Depends(get_db)):
    """Fetch all posts with post_status='Schedule Post'."""

    scheduled_posts = db.query(Post).filter(Post.post_status == "Schedule Post").all()

    if not scheduled_posts:
        return {"message": "No scheduled posts found."}

    return {"scheduled_posts": scheduled_posts}


ready_template_posts = []

async def check_scheduled_template_posts():
    """Continuously checks for scheduled template posts and posts them when the time matches."""
    global ready_template_posts
    await asyncio.sleep(300)  # Initial delay before starting the check

    while True:
        print("🔍 Checking scheduled template posts...")
        session = SessionLocal()

        try:
            posts = session.query(TemplatePosts).filter(
                TemplatePosts.status == "Scheduled Post",
                TemplatePosts.posted == False
            ).all()
            print(f"✅ Found {len(posts)} scheduled template posts.")

            ready_template_posts.clear()

            for post in posts:
                print(f"📝 Checking template ID: {post.template_id}")

                try:
                    if not post.time_zone:
                        post.time_zone = "UTC"

                    source_timezone = pytz.timezone(post.time_zone)
                    ist_timezone = pytz.timezone("Asia/Kolkata")

                    if post.scheduled_date_time.tzinfo is None:
                        scheduled_time = source_timezone.localize(post.scheduled_date_time)
                    else:
                        scheduled_time = post.scheduled_date_time.astimezone(source_timezone)

                    scheduled_time_ist = scheduled_time.astimezone(ist_timezone)
                    current_time_ist = datetime.now(ist_timezone)

                    print(f"⏳ Scheduled Time (IST): {scheduled_time_ist}, Current Time (IST): {current_time_ist}")

                    if scheduled_time_ist <= current_time_ist:
                        message = f"🚀 Template {post.template_id} is ready to post!"
                        ready_template_posts.append(message)

                        image_urls = []
                        if post.template_img:
                            base_url = "https://marketing.aussizzdesk.com/assets/img/template_img/"
                            filenames = [name.strip() for name in post.template_img.split(",") if name.strip()]
                            for name in filenames:
                                full_url = f"{base_url}{name}"
                                image_urls.append(full_url)

                        if post.image_url:
                            urls = [url.strip() for url in post.image_url.split(",") if url.strip()]
                            image_urls.extend(urls)

                        valid_image_urls = []
                        for url in image_urls:
                            try:
                                response = requests.head(url, timeout=30)
                                if response.status_code < 400:
                                    valid_image_urls.append(url)
                                else:
                                    print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
                            except Exception as e:
                                print(f"⚠️ Error checking image URL {url}: {e}")

                        print("✅ Final Valid Image URLs:", valid_image_urls)

                        platforms = [p.strip().lower() for p in post.template_platform.split(",") if p.strip()]

                        all_success = True
                        platform_results = []

                        for platform in platforms:
                            cleaned_content = clean_post_content(post.template_content)

                            try:
                                if platform == "twitter":
                                    result = post_to_twitter(cleaned_content, valid_image_urls)
                                elif platform == "linkedin":
                                    result = post_to_linkedin(cleaned_content, valid_image_urls)
                                elif platform == "instagram":
                                    result = post_to_instagram(cleaned_content, valid_image_urls)
                                elif platform == "facebook":
                                    result = post_to_facebook(cleaned_content, valid_image_urls)
                                else:
                                    continue

                                platform_results.append(result)

                                if not result or result.get("status") != "success":
                                    all_success = False
                                    print(f"❌ {platform.capitalize()} post failed: {result.get('message')}")

                            except Exception as e:
                                print(f"❌ Exception in posting to {platform}: {str(e)}")
                                platform_results.append({"status": "error", "platform": platform, "message": str(e)})

                        success_count = sum(1 for r in platform_results if r.get("status") == "success")
                        failed_platforms = [r.get("platform") for r in platform_results if r.get("status") != "success"]

                        if success_count == len(platforms):
                            post.posted = True
                            post.status = "Posted"
                            print(f"✅ Template {post.template_id} marked as Posted.")
                        elif success_count > 0:
                            post.posted = True
                            failed_list = ", ".join(failed_platforms)
                            post.status = f"Posting Error: {failed_list}"
                            print(f"⚠ Partial success: Template {post.template_id} marked as Posting Error. Failed platforms: {failed_list}")
                        else:
                            post.posted = False
                            failed_list = ", ".join(failed_platforms)
                            post.status = f"Posting Error: {failed_list}"
                            print(f"❌ Template {post.template_id} marked as Posting Error. All platforms failed: {failed_list}")

                        session.commit()

                except Exception as e:
                    print(f"❌ Timezone Error for Template {post.template_id}: {e}")

            print(f"📌 Ready Template Posts: {ready_template_posts}")
            await asyncio.sleep(300)

        finally:
            session.close()

# @app.on_event("startup")
# async def startup_template_event():
#     asyncio.create_task(check_scheduled_template_posts())

@app.get("/scheduled_template_posts")
def get_scheduled_template_posts():
    """API to fetch scheduled template posts that are ready to be posted."""
    return {"ready_template_posts": ready_template_posts}




def allowed_file(filename: str) -> bool:
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS

@app.post("/upload_template_img")
async def upload_template_img(
    template_id: int = Form(...),   # <-- ADD Form(...)
    current_user_id: int = Form(...),  # <-- ADD Form(...)
    files: List[UploadFile] = File(...),
    db: Session = Depends(get_db)
):
    if len(files) > 5:
        raise HTTPException(status_code=400, detail="You can upload a maximum of 5 images.")

    uploaded_filenames = []

    # Fetch template from DB
    template_post = db.query(TemplatePosts).filter(TemplatePosts.template_id == template_id).first()
    if not template_post:
        raise HTTPException(status_code=404, detail="Template not found")

    for file in files:
        if not allowed_file(file.filename):
            raise HTTPException(status_code=400, detail=f"Invalid file type for file {file.filename}. Only JPG, JPEG, and PNG allowed.")

        # Generate a unique filename
        new_filename = generate_unique_filename(file.filename)
        file_path = IMAGE_DIR / new_filename

        # Save file to directory
        with file_path.open("wb") as buffer:
            shutil.copyfileobj(file.file, buffer)

        uploaded_filenames.append(new_filename)

    # Store the image names as a comma-separated string (or adapt if you're using a related table)
    template_post.template_img = ",".join(uploaded_filenames)
    db.commit()

    return {"message": "Files uploaded successfully", "filenames": uploaded_filenames}




@app.delete("/delete_multi_posts")
async def delete_multiple_posts(image_names: List[str]):
    deleted_files = []
    not_found_files = []

    for image_name in image_names:
        image_path = IMAGE_DIR / image_name
        if image_path.exists() and image_path.is_file():
            image_path.unlink()
            deleted_files.append(image_name)
        else:
            not_found_files.append(image_name)

    if not deleted_files:
        raise HTTPException(status_code=404, detail=f"No files were found: {not_found_files}")

    return {"deleted": deleted_files, "not_found": not_found_files}




# Pydantic schema
@app.get("/latest_logs")
def get_latest_logs(
    offset: int = Query(0, ge=0),
    limit: int = Query(100, ge=1, le=1000),
    db: Session = Depends(get_db)
):
    logs = db.query(Log).order_by(desc(Log.id)).offset(offset).limit(limit).all()
    return {"logs": [log.__dict__ for log in logs]}


@app.get("/logs/count")
def count_logs(db: Session = Depends(get_db)):
    total_logs = db.query(func.count(Log.id)).scalar()
    return {"total_logs": total_logs}



class ImageCheckRequest(BaseModel):
    image_name_with_type: str  # e.g., "example.png"
    image_category: str        # should be "template"


@app.post("/image_present_template")
def check_template_image_present(image: ImageCheckRequest):
    # Extract file name and extension
    file_name, dot, file_extension = image.image_name_with_type.rpartition(".")

    # Validate file extension
    if not file_extension or file_extension.lower() not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Invalid file extension")

    # Only allow 'template' category
    if image.image_category.lower() != "template":
        raise HTTPException(
            status_code=400,
            detail="Invalid image category. Only 'template' is allowed for this endpoint."
        )

    # Build full image path
    image_path = IMAGE_DIR / image.image_name_with_type

    # Check if image exists
    if not image_path.exists():
        raise HTTPException(status_code=404, detail="Error: Image not found")

    return {
        "message": "Success: Image exists",
        "image_path": str(image_path.resolve())  # return full absolute path
    }





# File path for full logs
# File path for full logs
log_file_path = "log.txt"

# Optional: Remove old log file on restart
if os.path.exists(log_file_path):
    os.remove(log_file_path)

# Custom stream class to tee output to both console and file
class TeeStream:
    def __init__(self, *streams):
        self.streams = streams

    def write(self, data):
        for stream in self.streams:
            stream.write(data)
            stream.flush()

    def flush(self):
        for stream in self.streams:
            stream.flush()

# Open the log file in append mode
log_file = open(log_file_path, "a", encoding="utf-8")

# Redirect stdout and stderr to both terminal and log file
sys.stdout = TeeStream(sys.stdout, log_file)
sys.stderr = TeeStream(sys.stderr, log_file)

# Set up base logging for the app
log_format = "%(asctime)s - %(levelname)s - %(message)s"
logging.basicConfig(
    level=logging.INFO,
    format=log_format,
    handlers=[
        logging.FileHandler(log_file_path, mode="a", encoding="utf-8"),
        logging.StreamHandler(sys.stdout)
    ]
)

# Capture Uvicorn's main logs
uvicorn_logger = logging.getLogger("uvicorn")
uvicorn_logger.setLevel(logging.INFO)
uvicorn_logger.addHandler(logging.FileHandler(log_file_path, mode="a", encoding="utf-8"))

# Capture Uvicorn access logs
uvicorn_access_logger = logging.getLogger("uvicorn.access")
uvicorn_access_logger.setLevel(logging.INFO)
uvicorn_access_logger.addHandler(logging.FileHandler(log_file_path, mode="a", encoding="utf-8"))

# Capture Uvicorn error logs
uvicorn_error_logger = logging.getLogger("uvicorn.error")
uvicorn_error_logger.setLevel(logging.ERROR)
uvicorn_error_logger.addHandler(logging.FileHandler(log_file_path, mode="a", encoding="utf-8"))

# Log app startup
#logging.info("✅ Application startup complete.")

# Global exception handler
@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    tb = ''.join(traceback.format_exception(type(exc), exc, exc._traceback_))
    error_message = f"❌ Exception occurred:\nURL: {request.url}\n{tb}"
    print(error_message)
    return JSONResponse(status_code=500, content={"detail": "Internal Server Error"})

# Middleware to log all incoming requests with consistent formatting
@app.middleware("http")
async def log_requests(request: Request, call_next):
    try:
        response = await call_next(request)

        status_code = response.status_code
        status_text = responses.get(status_code, "Unknown Status")
        log_line = (
            f'INFO:     {request.client.host}:{request.scope["server"][1]} - '
            f'"{request.method} {request.url.path}?{request.url.query if request.url.query else ""} HTTP/1.1" '
            f'{status_code} {status_text}'
        )

        # Write directly to both console and file to ensure identical format
        print(log_line)  # Console (already handled by TeeStream to go into log.txt too)

        return response
    except Exception as e:
        logging.error(f"Middleware Error: URL={request.url} | Method={request.method} | Error={str(e)}")
        logging.error(traceback.format_exc())
        return JSONResponse(status_code=500, content={"detail": "Internal Server Error"})






class ErrorLog(Base):
    __tablename__ = 'error_logs'
    id = Column(Integer, primary_key=True, index=True)
    error_code = Column(String, nullable=True)
    api_name = Column(String, nullable=True)
    page_name = Column(Text, nullable=True)
    current_date_time = Column(TIMESTAMP, server_default=func.now())
    desc_apierror = Column(Text, nullable=True)

Base.metadata.create_all(bind=engine)

# TeeLogger class for terminal/print/traceback errors
class TeeLogger:
    def __init__(self):
        self.original_stdout = sys.stdout
        self.original_stderr = sys.stderr
        sys.stdout = self
        sys.stderr = self

    def write(self, message):
        self.original_stdout.write(message)
        self.original_stdout.flush()
        if self.should_log(message):
            self.log_to_db(message.strip())

    def flush(self):
        self.original_stdout.flush()

    def should_log(self, msg):
        if "200 OK" in msg or "INFO" in msg:
            return False
        return any(k in msg.lower() for k in ["error", "exception", "traceback", "rate limit"])

    def extract_error_code(self, msg):
        match = re.search(r"\b(4\d{2}|5\d{2})\b", msg)
        return match.group(0) if match else "500"

    def extract_api_info(self, msg):
        api_match = re.search(r"\"(GET|POST|PUT|DELETE) (.*?) HTTP", msg)
        url_match = re.search(r"(http[s]?://[^\s\"]+)", msg)

        api_name = api_match.group(2) if api_match else "print_log"
        full_url = url_match.group(1) if url_match else "print_log"
        page_name = full_url.split("?")[0] if "?" in full_url else full_url

        return api_name, page_name

    def log_to_db(self, msg):
        try:
            db = SessionLocal()
            error_code = self.extract_error_code(msg)
            api_name, page_name = self.extract_api_info(msg)

            log = ErrorLog(
                error_code=error_code,
                api_name=api_name,
                page_name=page_name,
                desc_apierror=msg[:1000]
            )
            db.add(log)
            db.commit()
            db.close()
        except Exception as e:
            self.original_stdout.write(f"[Logging Error] {e}\n")

tee_logger = TeeLogger()

# Middleware for catching API exceptions and HTTP error responses
from http.client import responses  # <-- Add this

class ErrorLoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        try:
            response = await call_next(request)
            if 400 <= response.status_code < 600:
                description = responses.get(response.status_code, "Error")
                self.log_error(
                    request,
                    f"{response.status_code} {description}"
                )
            return response
        except Exception:
            error_trace = traceback.format_exc()
            self.log_error(request, error_trace)
            raise

    def log_error(self, request: Request, message: str):
        try:
            db = SessionLocal()
            api_name = request.url.path
            full_url = str(request.url)
            page_name = full_url.split("?")[0]
            error_code = self.extract_error_code(message)

            log = ErrorLog(
                error_code=error_code,
                api_name=api_name,
                page_name=page_name,
                desc_apierror=message[:1000]
            )
            db.add(log)
            db.commit()
            db.close()
        except Exception as db_error:
            print(f"[DB Log Failure] {db_error}")

    def extract_error_code(self, msg):
        match = re.search(r"\b(4\d{2}|5\d{2})\b", msg)
        return match.group(0) if match else "500"


app.add_middleware(ErrorLoggingMiddleware)




@app.get("/get_error_logs")
def get_aus_users(current_userid: int, db: Session = Depends(get_db)):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # # Allowed roles
        allowed_roles = {"admin", "manager"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Fetch all Australian users
        query = text("SELECT * FROM error_logs")
        result = db.execute(query)
        users = result.fetchall()

        return {"users": [dict(row._mapping) for row in users]}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



@app.post("/post_now", response_model=PostCreate)
def post_now(
    post: PostCreate,
    current_userid: int,
    db: Session = Depends(get_db)
):
    platform = "Unknown"  # 🛡️ Prevent UnboundLocalError
    try:
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Clean post content
        cleaned_content = clean_post_content(post.post_content)

        # Handle image path
        # image_filename = os.path.basename(post.post_img_url) if post.post_img_url else None
        # print(f"📸 Received image filename: {image_filename}")
        # image_path = os.path.abspath(os.path.join("assets", "img", "post_img", image_filename)) if image_filename else None


        # image_filename = os.path.basename(post.template_img) if post.template_img else None
       #image_path = os.path.abspath(os.path.join("assets", "img", "template_img", image_filename)) if image_filename else None
        # image_path = f"https://marketing.aussizzdesk.com/post_img/{image_filename}" if image_filename else None


        # if image_path and not os.path.isfile(image_path):
        #     image_path = None  # Use fallback if image not found

        image_urls = []

        # 🔹 Handle `post.post_img_url` (comma-separated filenames like "img1.png, img2.png")
        if post.post_img_url:
            base_url = "https://marketing.aussizzdesk.com/post_img/"
            filenames = [name.strip() for name in post.post_img_url.split(",") if name.strip()]
            for name in filenames:
                full_url = f"{base_url}{name}"
                image_urls.append(full_url)

        # 🔹 Handle `post.image_url` (comma-separated full public URLs)
        if post.image_url:
            urls = [url.strip() for url in post.image_url.split(",") if url.strip()]
            image_urls.extend(urls)

        # 🔹 Optional: Validate if URLs are accessible
        valid_image_urls = []
        for url in image_urls:
            try:
                response = requests.head(url, timeout=5)
                if response.status_code < 400:
                    valid_image_urls.append(url)
                else:
                    print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
            except Exception as e:
                print(f"⚠️ Error checking image URL {url}: {e}")

        # Now use `valid_image_urls` wherever needed
        print("✅ Final Valid Image URLs:", valid_image_urls)


        # image_path = f"https://marketing.aussizzdesk.com/post_img/img_QJoOwJ.png"

        # Post instantly to platforms
        platforms = [p.strip().lower() for p in post.posting_platform.split(",")]
        # Track posting results
        all_success = True
        platform_results = []

        for platform in platforms:
            print(f"\n🔄 Attempting to post to: {platform.upper()}")
            try:
                if platform == "twitter":
                    result = post_to_twitter(cleaned_content, valid_image_urls)
                elif platform == "linkedin":
                    result = post_to_linkedin(cleaned_content, valid_image_urls)
                elif platform == "instagram":
                    result = post_to_instagram(cleaned_content, valid_image_urls)
                elif platform == "facebook":
                    result = post_to_facebook(cleaned_content, valid_image_urls)
                else:
                    continue  # Skip unknown platforms

                platform_results.append(result)

                if not result or result.get("status") != "success":
                    all_success = False
                    print(f"❌ {platform.capitalize()} post failed: {result.get('message')}")

            except Exception as e:
                all_success = False
                print(f"❌ Exception in posting to {platform}: {str(e)}")
                platform_results.append({"status": "error", "platform": platform, "message": str(e)})

        # Evaluate posting success
        success_count = sum(1 for r in platform_results if r.get("status") == "success")
        failed_platforms = [r.get("platform") for r in platform_results if r.get("status") != "success"]

        # Save post based on result
        new_post = Post(**post.dict())


        if success_count == len(platforms):
            new_post.post_status = "Posted"
            new_post.posted = True
            print(f"✅ Post {new_post.postid} marked as Posted.")
        elif success_count > 0:
            new_post.post_status = f"Posting Error: {', '.join(failed_platforms)}"
            new_post.posted = True
            print(f"⚠ Partial success: Post {new_post.postid} marked as Posting Error. Failed platforms: {', '.join(failed_platforms)}")
        else:
            new_post.post_status = f"Posting Error: {', '.join(failed_platforms)}"
            new_post.posted = False
            print(f"❌ All platforms failed: Post {new_post.postid} marked as Posting Error.")

        post_data = post.dict()
        post_data["post_posted_date_time"] = datetime.utcnow()  # Set current UTC time
        new_post = Post(**post_data)
        db.add(new_post)
        db.commit()
        db.refresh(new_post)



        # Update event post list
        if new_post.eventid:
            event = db.query(Event).filter(Event.id == new_post.eventid).first()
            if event:
                event.post_generated = f"{event.post_generated}, {new_post.postid}" if event.post_generated else str(new_post.postid)
                db.commit()

        # Log the action
        log_entry = Log(
            log_details=f"{user.name} has posted immediately: '{new_post.post_title}'",
            post_id=new_post.postid,
            user_email=user.email,
            user_name=user.name,
            user_role=user.role,
            user_action="Post Added",
            current_userid=user.user_id
        )
        db.add(log_entry)
        db.commit()

        return new_post

    except Exception as e:
        print(f"❌ Failed to post to {platform.upper()}: {e}")
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error in post_now:{str(e)}")




@app.post("/template_post_now")
async def template_post_now(
    request: UpdateTemplatePostRequest,
    template_id: int,
    current_userid: int,
    db: Session = Depends(get_db)
):
    user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    allowed_roles = ["admin", "manager", "user"]
    if user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    template_post = db.query(TemplatePosts).filter(TemplatePosts.template_id == template_id).first()
    if not template_post:
        raise HTTPException(status_code=404, detail="Template post not found")

    # Dynamically update all fields from the request
    update_data = request.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(template_post, key, value)

    db.commit()
    db.refresh(template_post)

    # Prepare image URLs
    image_urls = []

    if request.template_img:
        base_url = "https://marketing.aussizzdesk.com/template_img/"
        filenames = [name.strip() for name in request.template_img.split(",") if name.strip()]
        image_urls += [f"{base_url}{name}" for name in filenames]

    if hasattr(request, "image_url") and request.image_url:
        urls = [url.strip() for url in request.image_url.split(",") if url.strip()]
        image_urls.extend(urls)

    # Validate image URLs
    valid_image_urls = []
    for url in image_urls:
        try:
            response = requests.head(url, timeout=10)
            if response.status_code < 400:
                valid_image_urls.append(url)
            else:
                print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
        except Exception as e:
            print(f"⚠️ Error checking image URL {url}: {e}")

    print("✅ Final Valid Image URLs:", valid_image_urls)

    # Post to platforms
    platform_results = []
    platforms = [p.strip().lower() for p in request.template_platform.split(",")]

    for platform in platforms:
        cleaned_content = clean_post_content(request.template_content)
        try:
            if platform == "twitter":
                result = post_to_twitter(cleaned_content, valid_image_urls)
            elif platform == "linkedin":
                result = post_to_linkedin(cleaned_content, valid_image_urls)
            elif platform == "instagram":
                result = post_to_instagram(cleaned_content, valid_image_urls)
            elif platform == "facebook":
                result = post_to_facebook(cleaned_content, valid_image_urls)
            else:
                continue

            if not isinstance(result, dict):
                result = {"status": "error", "platform": platform, "message": "Invalid response from platform"}

            platform_results.append(result)

            if result.get("status") != "success":
                print(f"❌ {platform.capitalize()} post failed: {result.get('message')}")

        except Exception as e:
            print(f"❌ Exception occurred while posting to {platform.upper()}: {str(e)}")
            platform_results.append({"status": "error", "platform": platform, "message": str(e)})

    # Handle results safely
    success_count = sum(1 for r in platform_results if isinstance(r, dict) and r.get("status") == "success")
    failed_platforms = [r.get("platform") or "Unknown" for r in platform_results if isinstance(r, dict) and r.get("status") != "success"]

    if success_count == len(platforms):
        template_post.status = "Posted"
        template_post.posted = True
    elif success_count > 0:
        template_post.status = f"Partial success: Failed on {', '.join(failed_platforms)}"
        template_post.posted = True
    else:
        template_post.status = f"Posting Error: All platforms failed ({', '.join(failed_platforms)})"
        template_post.posted = False

    db.commit()
    db.refresh(template_post)

    log_entry = Log(
        date=datetime.utcnow(),
        user_email=user.email,
        user_name=user.name,
        user_role=user.role,
        user_action="Template Post Posted Now",
        current_userid=user.user_id,
        template_posts_id=template_post.template_id,
        log_details=f"{user.name} posted the template post '{template_post.template_title}' immediately."
    )

    db.add(log_entry)
    db.commit()

   # Return the updated data
    return {
        "message": "Template post updated successfully",
        "updated_template_post": update_data
    }





@app.get("/get_error_log_by_id/{log_id}")
def get_error_log_by_id(log_id: int, current_userid: int, db: Session = Depends(get_db)):
    try:
        # 1. Fetch the user making the request
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # 2. Allow only specific roles to access logs
        allowed_roles = {"admin", "manager"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Admin.")

        # 3. Query the error_logs table by ID
        query = text("SELECT * FROM error_logs WHERE id = :log_id")
        result = db.execute(query, {"log_id": log_id})
        error_log = result.fetchone()

        # 4. Return the result or raise not found
        if error_log:
            return {"error_log": dict(error_log._mapping)}
        else:
            raise HTTPException(status_code=404, detail="Error log not found")

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))




@app.put("/update_by_id_post_now/{postid}", response_model=PostCreate)
def update_by_id(
    postid: int,
    post: PostCreate,
    current_userid: int,
    db: Session = Depends(get_db)
):
    try:
        # Check user
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Get existing post
        existing_post = db.query(Post).filter(Post.postid == postid).first()
        if not existing_post:
            raise HTTPException(status_code=404, detail="Post not found")

        # Update post fields
        for key, value in post.dict(exclude_unset=True).items():
            setattr(existing_post, key, value)

        # Clean content
        cleaned_content = clean_post_content(post.post_content)

        # Handle image URLs
        image_urls = []

        # If post image URLs are provided
        if post.post_img_url:
            base_url = "https://marketing.aussizzdesk.com/post_img/"
            filenames = [name.strip() for name in post.post_img_url.split(",") if name.strip()]
            for name in filenames:
                full_url = f"{base_url}{name}"
                image_urls.append(full_url)

        # If additional image URLs are provided
        if post.image_url:
            urls = [url.strip() for url in post.image_url.split(",") if url.strip()]
            image_urls.extend(urls)

        # Validate image URLs (optional)
        valid_image_urls = []
        for url in image_urls:
            try:
                response = requests.head(url, timeout=5)
                if response.status_code < 400:
                    valid_image_urls.append(url)
                else:
                    print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
            except Exception as e:
                print(f"⚠️ Error checking image URL {url}: {e}")

        print("✅ Final Valid Image URLs:", valid_image_urls)

        # Track posting results
        all_success = True
        platform_results = []

        platforms = [p.strip().lower() for p in post.posting_platform.split(",")]

        for platform in platforms:
            cleaned_content = clean_post_content(post.post_content)
            try:
                result = None
                if platform == "twitter":
                    result = post_to_twitter(cleaned_content, valid_image_urls)
                elif platform == "linkedin":
                    result = post_to_linkedin(cleaned_content, valid_image_urls)
                elif platform == "instagram":
                    result = post_to_instagram(cleaned_content, valid_image_urls)
                elif platform == "facebook":
                    result = post_to_facebook(cleaned_content, valid_image_urls)

                # Ensure result is always a dict
                if result is None or not isinstance(result, dict):
                    result = {"status": "error", "platform": platform, "message": "No response from posting function."}

                platform_results.append(result)

                if result.get("status") != "success":
                    all_success = False
                    print(f"❌ {platform.capitalize()} post failed: {result.get('message')}")

            except Exception as e:
                all_success = False
                print(f"❌ Exception in posting to {platform}: {str(e)}")
                platform_results.append({
                    "status": "error",
                    "platform": platform,
                    "message": f"Exception: {str(e)}"
                })

        # Evaluate posting success
        success_count = sum(1 for r in platform_results if r.get("status") == "success")
        failed_platforms = [r.get("platform") for r in platform_results if r.get("status") != "success"]

        if success_count == len(platforms):
            existing_post.posted = True
            existing_post.post_status = "Posted"
            print(f"✅ Post {existing_post.postid} marked as Posted.")
        elif success_count > 0:
            existing_post.posted = True
            failed_list = ", ".join(failed_platforms)
            existing_post.post_status = f"Posting Error: {failed_list}"
            print(f"⚠ Partial success: Post {existing_post.postid} marked as Posting Error. Failed platforms: {failed_list}")
        else:
            existing_post.posted = False
            failed_list = ", ".join(failed_platforms)
            existing_post.post_status = f"Posting Error: {failed_list}"
            print(f"❌ Post {existing_post.postid} marked as Posting Error. All platforms failed: {failed_list}")

        db.commit()

        # Update event if linked
        if existing_post.eventid:
            event = db.query(Event).filter(Event.id == existing_post.eventid).first()
            if event:
                if event.post_generated:
                    event.post_generated = f"{event.post_generated}, {existing_post.postid}"
                else:
                    event.post_generated = str(existing_post.postid)
                db.commit()

        # Log the update + instant post
        log_entry = Log(
            date=datetime.utcnow(),
            log_details=f"{user.name} updated and instantly posted '{existing_post.post_title}'.",
            post_id=postid,
            user_email=user.email,
            user_name=user.name,
            user_role=user.role,
            user_action="Post Updated",
            current_userid=user.user_id
        )
        db.add(log_entry)
        db.commit()

        return existing_post

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error in update_by_id: {str(e)}")





@app.post("/duplicate_posts")
def duplicate_post(postid: int = Query(...), current_userid: int = Query(...), db: Session = Depends(get_db)):
    try:
        # Step 1: Verify user exists
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Step 2: Check user role
        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Step 3: Fetch the original post
        original_post = db.query(Post).filter(Post.postid == postid).first()
        if not original_post:
            raise HTTPException(status_code=404, detail="Original post not found")

        # Step 4: Prepare schedule/post time logic
        now = datetime.utcnow()
        if original_post.post_status == "Scheduled Post":
            schedule_time = original_post.post_schedule_date_time
            posted_time = original_post.post_posted_date_time
        else:
            schedule_time = now
            posted_time = now

        # Step 5: Duplicate the post
        duplicated_post = Post(
            post_schedule_date_time=schedule_time,
            post_posted_date_time=posted_time,
            post_img_url=original_post.post_img_url,
            post_goal=original_post.post_goal,
            posting_platform=original_post.posting_platform,
            tonality=original_post.tonality,
            target_audience=original_post.target_audience,
            post_content=original_post.post_content,
            post_status="Duplicate",  # Overridden field
            newsid=original_post.newsid,
            generated_hashtags=original_post.generated_hashtags,
            posted_by=original_post.posted_by,
            schedule_by=original_post.schedule_by,
            post_title=original_post.post_title,
            post_source=original_post.post_source,
            post_instructions=original_post.post_instructions,
            time_zone=original_post.time_zone,
            eventid=original_post.eventid,
            posted=False,  # Reset posted flag
            chatgpt_model=original_post.chatgpt_model,
            image_url=original_post.image_url,
            posting_for=original_post.posting_for,

            # Facebook fields
            facebook_image_url=original_post.facebook_image_url,
            facebook_image_upload=original_post.facebook_image_upload,
            facebook_video_url=original_post.facebook_video_url,

            # Instagram fields
            insta_image_url=original_post.insta_image_url,
            insta_image_upload=original_post.insta_image_upload,
            insta_video_url=original_post.insta_video_url,

            # LinkedIn fields
            linkedin_image_url=original_post.linkedin_image_url,
            linkedin_image_upload=original_post.linkedin_image_upload,
            linkedin_video_url=original_post.linkedin_video_url,
            linkedin_docs=original_post.linkedin_docs,

            # Twitter fields
            twitter_image_url=original_post.twitter_image_url,
            twitter_image_upload=original_post.twitter_image_upload,
            twitter_video_url=original_post.twitter_video_url,

            # Platform content fields
            facebook_content=original_post.facebook_content,
            twitter_content=original_post.twitter_content,
            insta_content=original_post.insta_content,
            linkedin_content=original_post.linkedin_content,
            api_group_ids=original_post.api_group_ids
        )

        db.add(duplicated_post)
        db.commit()
        db.refresh(duplicated_post)

        # Step 6: Log the duplication
        log = Log(
            date=datetime.utcnow(),
            log_details=f"{user.name} duplicated post '{original_post.post_title}' to new post ID {duplicated_post.postid}.",
            post_id=duplicated_post.postid,
            user_email=user.email,
            user_name=user.name,
            user_role=user.role,
            user_action="Post Duplicated",
            current_userid=user.user_id
        )
        db.add(log)
        db.commit()

        return {
            "message": "Post duplicated successfully",
            "new_postid": duplicated_post.postid,
            "post_status": duplicated_post.post_status
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error duplicating post: {str(e)}")



@app.post("/duplicate_template_posts")
def duplicate_template_posts(
    template_id: int = Query(...),
    current_userid: int = Query(...),
    db: Session = Depends(get_db)
):
    try:
        # Step 1: Verify the user exists
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Step 2: Fetch the original template post
        original_template = db.query(TemplatePosts).filter(TemplatePosts.template_id == template_id).first()
        if not original_template:
            raise HTTPException(status_code=404, detail="Original template post not found")

        # Step 3: Prepare schedule/post time logic
        now = datetime.utcnow()
        if original_template.status and original_template.status.lower() == "scheduled post":
            schedule_time = original_template.scheduled_date_time
            created_time = original_template.created
        else:
            schedule_time = now
            created_time = now

        # Step 4: Create the duplicated template post
        duplicated_template = TemplatePosts(
            template_title=original_template.template_title,
            template_content=original_template.template_content,
            template_img=original_template.template_img,
            created=created_time,
            chatgpt_model=original_template.chatgpt_model,
            scheduled_date_time=schedule_time,
            time_zone=original_template.time_zone,
            status="Duplicate",  # Overriding the status
            posted=False,        # Resetting the posted flag
            template_platform=original_template.template_platform,
            image_url=original_template.image_url,
            posting_for=original_template.posting_for,

            # Facebook
            facebook_image_url=original_template.facebook_image_url,
            facebook_image_upload=original_template.facebook_image_upload,
            facebook_video_url=original_template.facebook_video_url,

            # Instagram
            insta_image_url=original_template.insta_image_url,
            insta_image_upload=original_template.insta_image_upload,
            insta_video_url=original_template.insta_video_url,

            # LinkedIn
            linkedin_image_url=original_template.linkedin_image_url,
            linkedin_image_upload=original_template.linkedin_image_upload,
            linkedin_video_url=original_template.linkedin_video_url,
            linkedin_docs=original_template.linkedin_docs,

            # Twitter
            twitter_image_url=original_template.twitter_image_url,
            twitter_image_upload=original_template.twitter_image_upload,
            twitter_video_url=original_template.twitter_video_url,

            # Platform content
            facebook_content=original_template.facebook_content,
            twitter_content=original_template.twitter_content,
            insta_content=original_template.insta_content,
            linkedin_content=original_template.linkedin_content,

            # API Group IDs
            api_group_ids=original_template.api_group_ids
        )

        db.add(duplicated_template)
        db.commit()
        db.refresh(duplicated_template)

        return {
            "message": "Template post duplicated successfully.",
            "new_template_id": duplicated_template.template_id,
            "status": duplicated_template.status,
            "posted": duplicated_template.posted
        }

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error duplicating template post: {str(e)}")


@app.delete("/delete_multiple_images")
async def delete_multiple_images(image_names: List[str]):
    deleted_files = []
    not_found_files = []

    for image_name in image_names:
        image_path = POST_IMG_DIR / image_name
        if image_path.exists() and image_path.is_file():
            image_path.unlink()
            deleted_files.append(image_name)
        else:
            not_found_files.append(image_name)

    if not deleted_files:
        raise HTTPException(status_code=404, detail=f"No files were found: {not_found_files}")

    return {
        "deleted": deleted_files,
        "not_found": not_found_files
    }







@app.post("/create_linkedin_posts", response_class=HTMLResponse)
def create_linkedin_posts(data: GeneratePostRequest, current_userid: int, db: Session = Depends(get_db)):
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="OpenAI API Key not found")

    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    llm = ChatOpenAI(model=data.chatgpt_model, openai_api_key=openai_api_key)

    default_limit = PLATFORM_CHARACTER_LIMITS.get("linkedin", (400, 500))
    char_min, char_max = extract_character_limit(data.instructions, default_limit)
    instructions = data.instructions.strip() if data.instructions else "No specific instructions"

    prompt = ChatPromptTemplate.from_template(f"""
        You are generating a professional and engaging LinkedIn post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).

        Post Requirements:
        - Goal: {data.goal.strip()}
        - Target Audience: {data.audience.strip()} (Focus on professionals, students, and migrants in Australia)
        - Tone: {data.tone.strip()} (Professional, inspiring, and conversational using Australian English)
        - Platform: LinkedIn
        - Source of Inspiration: {data.source.strip()}
        - Additional Instructions: {instructions}

        Content Guidelines:
        - Generate only the post content—DO NOT add explanations, introductions, or formatting notes.
        - Character Limit: Ensure the post is between {char_min}-{char_max} characters.
        - Maintain a professional yet engaging tone, focusing on industry insights, career advice, or educational opportunities.
        - Start with a thought-provoking question or statistic to hook the reader.
        - Include a clear, persuasive CTA (e.g., "Connect with us", "Learn more at aussizzgroup.com").
        - For News Articles & Updates: Start with the news, then subtly tie in Aussizz services.
        - For Market Trends: Connect trends to migration or education (e.g., job market insights).
        - For Festival Posts: Highlight cultural significance, professional networking opportunities, and inclusivity in Australia. Avoid promotional content.
        - Use Australian English spelling and phrasing.
        - Include 10-15 relevant hashtags (e.g., #MigrationAustralia, #EducationConsultancy).
        - Avoid generic AI text, overly promotional language, or repetition.
        - If additional instructions conflict with these guidelines, prioritize the instructions.
        - Avoid wrapping the post content in quotes or using typical AI fillers. Make it sound authentic, not templated.
        Generate the post with proper line breaks and indentation for readability.
    """)

    response = llm.invoke(prompt.format())
    generated_post = response.content.strip()
    # Remove leading/trailing quotes only if the entire string is quoted
    if generated_post.startswith('"') and generated_post.endswith('"'):
        generated_post = generated_post[1:-1]
    elif generated_post.startswith("'") and generated_post.endswith("'"):
        generated_post = generated_post[1:-1]
    return generated_post



@app.post("/create_facebook_posts", response_class=HTMLResponse)
def create_facebook_posts(data: GeneratePostRequest, current_userid: int, db: Session = Depends(get_db)):
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="OpenAI API Key not found")

    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    llm = ChatOpenAI(model=data.chatgpt_model, openai_api_key=openai_api_key)

    default_limit = PLATFORM_CHARACTER_LIMITS.get("facebook", (150, 250))
    char_min, char_max = extract_character_limit(data.instructions, default_limit)
    instructions = data.instructions.strip() if data.instructions else "No specific instructions"

    prompt = ChatPromptTemplate.from_template(f"""
        You are generating a vibrant and engaging Facebook post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).

        Post Requirements:
        - Goal: {data.goal.strip()}
        - Target Audience: {data.audience.strip()} (Focus on students and migrants in Australia)
        - Tone: {data.tone.strip()} (Friendly, conversational, and approachable using Australian English)
        - Platform: Facebook
        - Source of Inspiration: {data.source.strip()}
        - Additional Instructions: {instructions}

        Content Guidelines:
        - Generate only the post content—DO NOT add explanations or formatting notes.
        - Character Limit: Ensure the post is between {char_min}-{char_max} characters.
        - Keep it short, punchy, and engaging with line breaks, emojis, and a strong CTA.
        - Start with a relatable question, fun fact, or bold statement to grab attention.
        - For News Articles & Updates: Lead with the update, then promote Aussizz services briefly.
        - For Market Trends: Use relatable trends (e.g., memes) tied to migration or education.
        - For Festival Posts: Share historical context, cultural significance, and Australian celebrations. Avoid promotional content.
        - Use Australian English spelling and phrasing.
        - Include 10-15 relevant hashtags (e.g., #StudyInAustralia, #AussizzGroup).
        - Avoid generic AI text, excessive promotion, or repetition.
        - If additional instructions conflict with these guidelines, prioritize the instructions.
        - Avoid wrapping the post content in quotes or using typical AI fillers. Make it sound authentic, not templated.
        Generate the post with proper line breaks, emojis, and indentation.
    """)

    response = llm.invoke(prompt.format())
    generated_post = response.content.strip()
    # Remove leading/trailing quotes only if the entire string is quoted
    if generated_post.startswith('"') and generated_post.endswith('"'):
        generated_post = generated_post[1:-1]
    elif generated_post.startswith("'") and generated_post.endswith("'"):
        generated_post = generated_post[1:-1]
    return generated_post


@app.post("/create_instagram_posts", response_class=HTMLResponse)
def create_instagram_posts(data: GeneratePostRequest, current_userid: int, db: Session = Depends(get_db)):
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="OpenAI API Key not found")

    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    llm = ChatOpenAI(model=data.chatgpt_model, openai_api_key=openai_api_key)

    default_limit = PLATFORM_CHARACTER_LIMITS.get("instagram", (300, 400))
    char_min, char_max = extract_character_limit(data.instructions, default_limit)
    instructions = data.instructions.strip() if data.instructions else "No specific instructions"

    prompt = ChatPromptTemplate.from_template(f"""
        You are generating a visually appealing and engaging Instagram post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).

        Post Requirements:
        - Goal: {data.goal.strip()}
        - Target Audience: {data.audience.strip()} (Focus on young students and migrants in Australia)
        - Tone: {data.tone.strip()} (Fun, trendy, and conversational using Australian English)
        - Platform: Instagram
        - Source of Inspiration: {data.source.strip()}
        - Additional Instructions: {instructions}

        Content Guidelines:
        - Generate only the post content—DO NOT add explanations or formatting notes.
        - Character Limit: Ensure the post is between {char_min}-{char_max} characters.
        - Craft short, catchy text optimized for captions with emojis, line breaks, and a bold CTA.
        - Start with a trendy phrase, emoji, or question to hook the audience.
        - For News Articles & Updates: Highlight the news, then add a subtle Aussizz service mention.
        - For Market Trends: Use viral trends or memes linked to education or migration.
        - For Festival Posts: Focus on vibrant storytelling about the festival’s history, cultural importance, and Australian celebrations. Avoid promotional content.
        - Use Australian English spelling and phrasing.
        - Include 10-15 relevant hashtags (e.g., #AustraliaMigration, #StudyAbroad).
        - Avoid generic AI text, overly promotional language, or repetition.
        - If additional instructions conflict with these guidelines, prioritize the instructions.
        - Avoid wrapping the post content in quotes or using typical AI fillers. Make it sound authentic, not templated.
        Generate the post with proper line breaks, emojis, and indentation.
    """)

    response = llm.invoke(prompt.format())
    generated_post = response.content.strip()
    # Remove leading/trailing quotes only if the entire string is quoted
    if generated_post.startswith('"') and generated_post.endswith('"'):
        generated_post = generated_post[1:-1]
    elif generated_post.startswith("'") and generated_post.endswith("'"):
        generated_post = generated_post[1:-1]
    return generated_post


@app.post("/create_twitter_posts", response_class=HTMLResponse)
def create_twitter_posts(data: GeneratePostRequest, current_userid: int, db: Session = Depends(get_db)):
    if not openai_api_key:
        raise HTTPException(status_code=500, detail="OpenAI API Key not found")

    current_user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
    if not current_user:
        raise HTTPException(status_code=404, detail="Current user not found")

    allowed_roles = {"admin", "manager", "user"}
    if current_user.role.lower() not in allowed_roles:
        raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

    llm = ChatOpenAI(model=data.chatgpt_model, openai_api_key=openai_api_key)

    default_limit = PLATFORM_CHARACTER_LIMITS.get("twitter", (250, 280))
    char_min, char_max = extract_character_limit(data.instructions, default_limit)
    instructions = data.instructions.strip() if data.instructions else "No specific instructions"

    prompt = ChatPromptTemplate.from_template(f"""
        You are generating a sharp, concise, and engaging Twitter (X) post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).

        Post Requirements:
        - Goal: {data.goal.strip()}
        - Target Audience: {data.audience.strip()} (Focus on students, professionals, and migrants in Australia)
        - Tone: {data.tone.strip()} (Witty, informative, and engaging using Australian English)
        - Platform: Twitter (X)
        - Source of Inspiration: {data.source.strip()}
        - Additional Instructions: {instructions}

        Content Guidelines:
        - Generate only the post content—DO NOT add explanations or formatting notes.
        - Character Limit: Ensure the post is between {char_min}-{char_max} characters.
        - Make it punchy, relevant, and scroll-stopping.
        - Start with a bold question, stat, or opinion to grab attention.
        - Include 3-5 high-impact hashtags (e.g., #MigrationUpdate, #StudyAbroad).
        - Use abbreviations, emojis, and line breaks only where necessary.
        - For News or Trends: Lead with insight, then add subtle Aussizz relevance.
        - For Festival Posts: Be cultural, fun, and inclusive—but not promotional.
        - Avoid overly generic AI text or repeated phrasing.
        - Prioritize the instructions above if any conflicts arise.
        - Avoid wrapping the post content in quotes or using typical AI fillers. Make it sound authentic, not templated.
        Generate the tweet with proper formatting, spacing, and flow.
    """)

    response = llm.invoke(prompt.format())
    generated_post = response.content.strip()
    # Remove leading/trailing quotes only if the entire string is quoted
    if generated_post.startswith('"') and generated_post.endswith('"'):
        generated_post = generated_post[1:-1]
    elif generated_post.startswith("'") and generated_post.endswith("'"):
        generated_post = generated_post[1:-1]
    return generated_post




class ApiManage(Base):
    __tablename__ = "api_manage"

    api_manage_id = Column(Integer, primary_key=True, autoincrement=True)
    account_name = Column(String(255))
    account_type = Column(String(255))
    insagram_page_id = Column(Text)
    instagram_access_token = Column(Text)
    facebook_page_id = Column(Text)
    facebook_access_token = Column(Text)
    linkedin_page_id = Column(Text)
    linkedin_access_token = Column(Text)
    twitter_customer_key = Column(Text)
    twitter_customer_secret = Column(Text)
    twitter_access_token = Column(Text)
    twitter_access_secret = Column(Text)
    platform = Column(String(255))  # added field
    account_link = Column(Text)


# Pydantic model for request body
class ApiManageCreate(BaseModel):
    account_name: str
    account_type: str
    insagram_page_id: str = None
    instagram_access_token: str = None
    facebook_page_id: str = None
    facebook_access_token: str = None
    linkedin_page_id: str = None
    linkedin_access_token: str = None
    twitter_customer_key: str = None
    twitter_customer_secret: str = None
    twitter_access_token: str = None
    twitter_access_secret: str = None
    platform: str = None
    account_link: str = None

@app.post("/add_api_manage")
def add_api_manage(api_manage: ApiManageCreate, db: Session = Depends(get_db)):
    try:
        # Encrypt sensitive fields
        new_api_manage = ApiManage(
            account_name=api_manage.account_name,
            account_type=api_manage.account_type,
            insagram_page_id=encrypt_value(api_manage.insagram_page_id) if api_manage.insagram_page_id else None,
            instagram_access_token=encrypt_value(api_manage.instagram_access_token) if api_manage.instagram_access_token else None,
            facebook_page_id=encrypt_value(api_manage.facebook_page_id) if api_manage.facebook_page_id else None,
            facebook_access_token=encrypt_value(api_manage.facebook_access_token) if api_manage.facebook_access_token else None,
            linkedin_page_id=encrypt_value(api_manage.linkedin_page_id) if api_manage.linkedin_page_id else None,
            linkedin_access_token=encrypt_value(api_manage.linkedin_access_token) if api_manage.linkedin_access_token else None,
            twitter_customer_key=encrypt_value(api_manage.twitter_customer_key) if api_manage.twitter_customer_key else None,
            twitter_customer_secret=encrypt_value(api_manage.twitter_customer_secret) if api_manage.twitter_customer_secret else None,
            twitter_access_token=encrypt_value(api_manage.twitter_access_token) if api_manage.twitter_access_token else None,
            twitter_access_secret=encrypt_value(api_manage.twitter_access_secret) if api_manage.twitter_access_secret else None,
            platform=api_manage.platform,
            account_link=api_manage.account_link
        )

        db.add(new_api_manage)
        db.commit()
        db.refresh(new_api_manage)

        return {"message": "API manage record added successfully", "api_manage_id": new_api_manage.api_manage_id}

    except Exception as e:
        db.rollback()
        raise HTTPException(status_code=500, detail=f"Error adding API Manage: {str(e)}")




@app.get("/get_api_manage")
def get_api_manage(current_userid: int, db: Session = Depends(get_db)):
    try:
        # Step 1: Verify the user
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Step 2: Role-based access control
        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Step 3: Fetch all API manage records
        query = text("SELECT * FROM api_manage")
        result = db.execute(query)
        api_data = result.fetchall()

        # Step 4: Decrypt sensitive fields
        decrypted_api_manage = []
        for row in api_data:
            row_dict = dict(row._mapping)

            # Corrected encrypted fields list
            encrypted_fields = [
                'insagram_page_id',
                'instagram_access_token',
                'facebook_page_id',
                'facebook_access_token',
                'linkedin_page_id',
                'linkedin_access_token',
                'twitter_customer_key',
                'twitter_customer_secret',
                'twitter_access_token',
                'twitter_access_secret'
            ]

            for field in encrypted_fields:
                if field in row_dict and row_dict[field] is not None:
                    row_dict[field] = decrypt_value(row_dict[field])

            decrypted_api_manage.append(row_dict)

        return {"api_manage": decrypted_api_manage}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))







@app.put("/update_api_manage_id")
def update_api_manage_id(
    api_manage_id: int,   # <- coming separately now like current_userid
    request: ApiManageCreate,
    current_userid: int,
    db: Session = Depends(get_db)
):
    try:
        # Step 1: Check if user exists
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Step 2: Role validation
        allowed_roles = ["admin", "manager", "user"]
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access denied. Contact manager.")

        # Step 3: Check if api_manage_id exists
        query = text("SELECT * FROM api_manage WHERE api_manage_id = :id")
        result = db.execute(query, {"id": api_manage_id}).fetchone()

        if not result:
            raise HTTPException(status_code=404, detail="api_manage_id not found")

        # Step 4: Prepare update data
        update_data = {}
        encrypted_fields = [
            'insagram_page_id',
            'instagram_access_token',
            'facebook_page_id',
            'facebook_access_token',
            'linkedin_page_id',
            'linkedin_access_token',
            'twitter_customer_key',
            'twitter_customer_secret',
            'twitter_access_token',
            'twitter_access_secret'
        ]

        request_dict = request.dict()

        for field, value in request_dict.items():
            if value is None:
                continue
            if field in encrypted_fields:
                update_data[field] = encrypt_value(value)
            else:
                update_data[field] = value

        if not update_data:
            raise HTTPException(status_code=400, detail="No valid fields to update.")

        # Step 5: Update the table
        set_clause = ", ".join([f"{key} = :{key}" for key in update_data.keys()])
        update_query = text(f"""
            UPDATE api_manage
            SET {set_clause}
            WHERE api_manage_id = :api_manage_id
        """)

        update_data["api_manage_id"] = api_manage_id
        db.execute(update_query, update_data)
        db.commit()

        # Step 6: Add log entry
        # log_entry = Log(
        #     log_details=f"{user.name} has updated API Manage ID {api_manage_id}",
        #     user_email=user.email,
        #     user_name=user.name,
        #     user_role=user.role,
        #     user_action="Update API Manage ID",
        #     current_userid=current_userid,
        # )
        # db.add(log_entry)
        # db.commit()

        return {"message": "API Manage ID updated successfully"}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.delete("/delete_api_manage_id")
def delete_api_manage_id(api_manage_id: int, current_userid: int, db: Session = Depends(get_db)):
    try:
        # Step 1: Verify the user
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Step 2: Role-based access control
        allowed_roles = {"admin", "manager", "user"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Step 3: Check if api_manage_id exists
        query = text("SELECT * FROM api_manage WHERE api_manage_id = :id")
        result = db.execute(query, {"id": api_manage_id}).fetchone()

        if not result:
            raise HTTPException(status_code=404, detail="api_manage_id not found")

        # Step 4: Delete the record
        delete_query = text("DELETE FROM api_manage WHERE api_manage_id = :id")
        db.execute(delete_query, {"id": api_manage_id})
        db.commit()

        # Step 5: Add log entry
        # log_entry = Log(
        #     log_details=f"{user.name} has deleted API Manage ID {api_manage_id}",
        #     user_email=user.email,
        #     user_name=user.name,
        #     user_role=user.role,
        #     user_action="Delete API Manage ID",
        #     current_userid=current_userid,
        #     api_cred=f"API Manage ID {api_manage_id}"
        # )
        # db.add(log_entry)
        # db.commit()

        return {"message": "API Manage ID deleted successfully"}

    except Exception as e:
        # Add proper exception handling here
        raise HTTPException(status_code=500, detail=f"500: {str(e)}")





class ApiGroup(Base):
    __tablename__ = "api_groups"

    api_groups_id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    group_name = Column(String(255), nullable=False)
    api_manage_id = Column(Text, nullable=False)
    profile_link = Column(Text , nullable=True)

class ApiGroupCreate(BaseModel):
    group_name: str
    api_manage_id: str
    profile_link: str

@app.post("/add_api_groups")
def add_api_groups(data: ApiGroupCreate, current_userid: int, db: Session = Depends(get_db)):
    try:
        # User authorization
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        allowed_roles = {"admin", "manager"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Insert new group
        new_group = ApiGroup(
            group_name=data.group_name,
            api_manage_id=data.api_manage_id,
            profile_link=data.profile_link
        )
        db.add(new_group)
        db.commit()
        db.refresh(new_group)

        return {"message": "API group added successfully", "group": {
            "api_groups_id": new_group.api_groups_id,
            "group_name": new_group.group_name,
            "api_manage_id": new_group.api_manage_id,
            "profile_link" : new_group.profile_link
        }}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/get_api_groups")
def get_api_groups(current_userid: int, db: Session = Depends(get_db)):
    try:
        # Fetch user details from aus_users table
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Allowed roles
        allowed_roles = {"admin", "manager"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Fetch all API groups
        query = text("SELECT * FROM api_groups")
        result = db.execute(query)
        groups = result.fetchall()

        return {"api_groups": [dict(row._mapping) for row in groups]}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class ApiGroupUpdate(BaseModel):
    api_groups_id: int
    group_name: str
    api_manage_id: str
    profile_link: str

@app.put("/update_api_groups_id")
def update_api_groups(data: ApiGroupUpdate, current_userid: int, db: Session = Depends(get_db)):
    try:
        # Check user role
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        allowed_roles = {"admin", "manager"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Find the group to update
        group = db.query(ApiGroup).filter(ApiGroup.api_groups_id == data.api_groups_id).first()
        if not group:
            raise HTTPException(status_code=404, detail="API group not found")

        # Update fields
        group.group_name = data.group_name
        group.api_manage_id = data.api_manage_id
        group.profile_link=data.profile_link

        db.commit()
        db.refresh(group)

        return {
            "message": "API group updated successfully",
            "updated_group": {
                "api_groups_id": group.api_groups_id,
                "group_name": group.group_name,
                "api_manage_id": group.api_manage_id,
                "profile_link" : group.profile_link

            }
        }

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))



@app.delete("/delete_api_groups_id")
def delete_api_groups_id(api_groups_id: int, current_userid: int, db: Session = Depends(get_db)):
    try:
        # Verify user
        user = db.query(ausUser).filter(ausUser.user_id == current_userid).first()
        if not user:
            raise HTTPException(status_code=404, detail="User not found")

        # Role validation
        allowed_roles = {"admin", "manager"}
        if user.role.lower() not in allowed_roles:
            raise HTTPException(status_code=403, detail="Access Denied. Contact Manager.")

        # Find the API group to delete
        group = db.query(ApiGroup).filter(ApiGroup.api_groups_id == api_groups_id).first()
        if not group:
            raise HTTPException(status_code=404, detail="API group not found")

        # Delete the API group
        db.delete(group)
        db.commit()

        return {"message": "API group deleted successfully", "deleted_api_groups_id": api_groups_id}

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


class CreateTemplateRequest(BaseModel):
    content: str
    chatgpt_model: str = "gpt-4"
    generate_img: bool = False
    instruction: str
    platform: str  # e.g., 'linkedin', 'facebook', 'instagram', 'twitter'

platform_starting_lines = {
    "linkedin": "You are generating a professional and engaging LinkedIn post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).",
    "facebook": "You are generating a vibrant and engaging Facebook post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).",
    "instagram": "You are generating a visually appealing and engaging Instagram post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/).",
    "twitter": "You are generating a sharp, concise, and engaging Twitter (X) post for Aussizz Group, a leading Migration & Education consultancy. Their official website is [aussizzgroup.com](https://www.aussizzgroup.com/)."
}

@app.post("/create_template_on_platform")
def create_template(request: CreateTemplateRequest, db: Session = Depends(lambda: None)):
    if not request.content.strip():
        raise HTTPException(status_code=400, detail="Content cannot be empty")

    platform = request.platform.lower()
    if platform not in platform_starting_lines:
        raise HTTPException(status_code=400, detail="Invalid platform name")

    # Combine platform intro + user content
    starting_line = platform_starting_lines[platform]
    full_prompt = f"{starting_line}\n\n{request.content.strip()}"

    llm = ChatOpenAI(model=request.chatgpt_model, openai_api_key=api_key)

    content_prompt = ChatPromptTemplate.from_template(
        "Make this content more attractive: {content} and user instruction: {instruction} (use this instruction if they are releated to post content generations)"
    )
    formatted_prompt = content_prompt.format(content=full_prompt, instruction=request.instruction)
    response = llm.invoke(formatted_prompt)
    enhanced_content = response.content if hasattr(response, "content") else str(response)
    enhanced_content = " ".join(enhanced_content.strip().split())  # clean up extra spaces

    # Apply character limit
    default_range = PLATFORM_CHARACTER_LIMITS.get(platform, (100, 300))
    min_limit, max_limit = extract_character_limit(request.instruction, default_range)
    char_count = count_characters_excluding_spaces(enhanced_content)

    if char_count > max_limit:
        trimmed = ""
        for word in enhanced_content.split():
            if count_characters_excluding_spaces(trimmed + " " + word) <= max_limit:
                trimmed += " " + word
            else:
                break
        enhanced_content = trimmed.strip() + "..."

    image_name = None
    if request.generate_img:
        image_prompt_template = ChatPromptTemplate.from_template(f"""
            You are an expert in **AI-generated visual content**. Your task is to create **a highly detailed image prompt** for dalle.

            **Generated Post Content for Context:**
            {enhanced_content.strip()}

            user instruction: {request.instruction} (use this instruction if they are releated to image generations)

            **Ensure the image:**
            - Feels authentic and realistic (avoid overly stylized or AI-generated appearances).
            - Avoids exaggerated, fantasy-like elements such as glowing effects, oversized props, or surreal backgrounds.
            - Has a clean, minimalistic composition that focuses on the core message, avoiding unnecessary clutter.
            - If celebrating an achievement (e.g., visa approvals), visually communicate the milestone clearly and effectively.
            - For festive themes (e.g., Holi), include a **clear greeting or celebratory message prominently at the top of the image**.
            - The text should be **naturally integrated into the image** rather than added afterward and should be bold to look.
        """)
        image_prompt = image_prompt_template.format()
        img_response = llm.invoke(image_prompt)
        detailed_image_prompt = img_response.content.strip()

        dalle_response = requests.post(
            "https://api.openai.com/v1/images/generations",
            headers={"Authorization": f"Bearer {api_key}"},
            json={"model": "dall-e-3", "prompt": detailed_image_prompt, "n": 1, "size": "1024x1024"}
        )
        image_url = dalle_response.json().get("data", [{}])[0].get("url", "")

        if image_url:
            image_name = f"generated_img_{uuid.uuid4().hex}.png"
            image_path = IMAGE_DIR / image_name
            img_data = requests.get(image_url).content
            with open(image_path, "wb") as img_file:
                img_file.write(img_data)

    return {
        "original_content": request.content,
        "enhanced_content": enhanced_content,
        "image_name": image_name
    }





def generate_unique_filenames(filename: str) -> str:
    """Generate a unique filename to prevent overwriting."""
    file_extension = filename.split(".")[-1].lower()

    if file_extension not in ALLOWED_EXTENSION:
        raise HTTPException(status_code=400, detail="Invalid file type. Allowed types: pdf, doc, docx, xls, xlsx, txt")

    random_str = ''.join(random.choices(string.ascii_letters + string.digits, k=6))
    new_filename = f"{filename.rsplit('.', 1)[0]}_{random_str}.{file_extension}"
    return new_filename


@app.post("/upload_document")
async def upload_document(
    current_userid: int = Form(...),
    id: int = Form(...),
    type: str = Form(...),
    document: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    # Validate file extension
    extension = document.filename.split(".")[-1].lower()
    if extension not in ALLOWED_EXTENSION:
        raise HTTPException(status_code=400, detail="Unsupported file extension")

    # Generate a unique filename
    unique_filename = generate_unique_filenames(document.filename)

    if type == "post":
        post = db.query(Post).filter(Post.postid == id).first()
        if not post:
            raise HTTPException(status_code=404, detail="Post not found")

        # Delete old file from POST_DOCUMENT_DIR if it exists
        if post.linkedin_docs:
            old_file_path = POST_DOCUMENT_DIR / post.linkedin_docs.strip()
            if old_file_path.exists():
                old_file_path.unlink()

        # Save new file to POST_DOCUMENT_DIR
        new_file_path = POST_DOCUMENT_DIR / unique_filename
        with open(new_file_path, "wb") as buffer:
            shutil.copyfileobj(document.file, buffer)

        post.linkedin_docs = unique_filename
        db.commit()

    elif type == "template":
        template_post = db.query(TemplatePosts).filter(TemplatePosts.template_id == id).first()
        if not template_post:
            raise HTTPException(status_code=404, detail="Template Post not found")

        # Delete old file from TEMP_DOCUMENT_DIR if it exists
        if template_post.linkedin_docs:
            old_file_path = POST_DOCUMENT_DIR / template_post.linkedin_docs.strip()
            if old_file_path.exists():
                old_file_path.unlink()

        # Save new file to TEMP_DOCUMENT_DIR
        new_file_path = POST_DOCUMENT_DIR / unique_filename
        with open(new_file_path, "wb") as buffer:
            shutil.copyfileobj(document.file, buffer)

        template_post.linkedin_docs = unique_filename
        db.commit()

    else:
        raise HTTPException(status_code=400, detail="Invalid type, must be 'post' or 'template'")

    return JSONResponse(content={
        "message": "Document uploaded successfully (old file deleted and replaced)",
        "file_name": unique_filename,
        "current_userid": current_userid,
        "id": id,
        "type": type
    })





class DeleteDocRequest(BaseModel):
    id: int
    type: str  # "template" or "post"

@app.delete("/delete_docs_id")
def delete_doc(request: DeleteDocRequest, db: Session = Depends(get_db)):
    # Validate type
    if request.type not in ("template", "post"):
        raise HTTPException(status_code=400, detail="Invalid type. Must be 'template' or 'post'.")

    if request.type == "template":
        # Query template_posts table by template_id
        template_post = db.query(TemplatePosts).filter(TemplatePosts.template_id == request.id).first()
        if not template_post:
            raise HTTPException(status_code=404, detail="Template not found")

        doc_path = template_post.linkedin_docs
        if doc_path:
            # Delete file if exists
            full_path = os.path.join(POST_DOCUMENT_DIR, doc_path)
            if os.path.isfile(full_path):
                os.remove(full_path)

            # Remove doc reference from DB
            template_post.linkedin_docs = None
            db.commit()

        return {"message": "Template document deleted successfully."}

    else:  # type == "post"
        # Query posts table by post_id
        post = db.query(Post).filter(Post.postid == request.id).first()
        if not post:
            raise HTTPException(status_code=404, detail="Post not found")

        doc_path = post.linkedin_docs
        if doc_path:
            # Delete file if exists
            full_path = os.path.join(POST_DOCUMENT_DIR, doc_path)
            if os.path.isfile(full_path):
                os.remove(full_path)

            # Remove doc reference from DB
            post.linkedin_docs = None
            db.commit()

        return {"message": "Post document deleted successfully."}





@app.post("/check_document")
async def check_document(
    filename: str = Form(...),  # Filename should include the extension (e.g., "document.pdf")
    type: str = Form(...)       # "post" or "template"
):
    # Select correct directory based on type
    if type == "post":
        directory = POST_DOCUMENT_DIR
    elif type == "template":
        directory = POST_DOCUMENT_DIR
    else:
        raise HTTPException(status_code=400, detail="Invalid type. Must be 'post' or 'template'.")

    file_path = directory / filename

    # Check existence of the file
    if file_path.exists() and file_path.is_file():
        return JSONResponse(content={
            "message": "Document found successfully",
            "filename": filename
        })
    else:
        raise HTTPException(status_code=404, detail="Document not found")

ready_posts = []

async def check_scheduled_posts():
    """Continuously checks for posts ready to be published."""
    global ready_posts
    await asyncio.sleep(30)  # Initial delay
    while True:
        print("🔍 Checking scheduled posts...")

        session = SessionLocal()
        try:
            posts = session.query(Post).filter(
                Post.post_status == "Schedule Post",
                Post.posted == False
            ).all()

            print(f"✅ Found {len(posts)} scheduled posts.")
            ready_posts.clear()

            for post in posts:
                print(f"📝 Checking post ID: {post.postid}")
                try:
                    if post.time_zone is None:
                        post.time_zone = "UTC"
                        print(f"🌐 Time zone was None. Defaulting to UTC.")

                    source_timezone = pytz.timezone(post.time_zone)
                    ist_timezone = pytz.timezone("Asia/Kolkata")

                    scheduled_time = post.post_schedule_date_time
                    if scheduled_time.tzinfo is None:
                        scheduled_time = source_timezone.localize(scheduled_time)
                        print(f"🕒 Localized naive datetime to {post.time_zone}")
                    else:
                        scheduled_time = scheduled_time.astimezone(source_timezone)

                    scheduled_time_ist = scheduled_time.astimezone(ist_timezone)
                    current_time_ist = datetime.now(ist_timezone)

                    print(f"⏳ Scheduled Time (IST): {scheduled_time_ist}, Current Time (IST): {current_time_ist}")

                    if scheduled_time_ist > current_time_ist:
                        print(f"⏳ Post {post.postid} is not ready to be posted yet.")
                        continue

                    message = f"🚀 Post {post.postid} is ready to post!"
                    ready_posts.append(message)
                    print(message)

                    platforms = [p.strip().lower() for p in post.posting_platform.split(",")]
                    print(f"📣 Platforms to post: {platforms}")

                    # image_urls = []
                    # if post.post_img_url:
                    #     base_url = "https://marketing.aussizzdesk.com/assets/img/post_img/"
                    #     urls = [f"{base_url}{name.strip()}" for name in post.post_img_url.split(",") if name.strip()]
                    #     image_urls += urls
                    #     print(f"🖼 Post image URLs (server): {urls}")

                    # if post.image_url:
                    #     urls = [url.strip() for url in post.image_url.split(",") if url.strip()]
                    #     image_urls += urls
                    #     print(f"🌐 Post image URLs (external): {urls}")

                    # valid_image_urls = []
                    # for url in image_urls:
                    #     try:
                    #         response = requests.head(url, timeout=30)
                    #         if response.status_code < 400:
                    #             valid_image_urls.append(url)
                    #     except Exception as e:
                    #         print(f"⚠️ Error checking image URL {url}: {e}")
                    # print(f"✅ Valid image URLs: {valid_image_urls}")

                    platform_results = []
                    all_success = True

                    if not post.posting_for:
                        print(f"⚠️ Post {post.postid} has no posting_for ID. Skipping...")
                        continue

                    posting_for_ids = [int(pid.strip()) for pid in post.posting_for.split(",") if pid.strip().isdigit()]
                    print(f"🔑 Posting for IDs: {posting_for_ids}")

                    for pid in posting_for_ids:
                        print(f"🔍 Looking up credentials for ID {pid}")
                        api_accounts = session.query(ApiManage).filter(ApiManage.api_manage_id == pid).all()
                        if not api_accounts:
                            print(f"⚠️ No API credentials found for ID {pid}")
                            continue

                        for api in api_accounts:
                            platform = api.platform.lower()
                            account_type = api.account_type.lower()
                            content = clean_post_content(post.post_content)
                            print(f"🌐 Preparing to post on {platform} as {account_type}")

                            if platform not in platforms:
                                print(f"⛔ Platform '{platform}' not in requested platforms. Skipping...")
                                continue

                            try:
                                creds = {}
                                print(f"🔐 Decrypting credentials for {platform} ({account_type})")

                                if platform == "facebook":
                                    image_urls = []
                                    video_urls = []

                                    if post.facebook_image_upload:
                                        base_url = "https://marketing.aussizzdesk.com/assets/img/post_img/"
                                        filenames = [name.strip() for name in post.facebook_image_upload.split(",") if name.strip()]
                                        for name in filenames:
                                            full_url = f"{base_url}{name}"
                                            image_urls.append(full_url)

                                    if post.facebook_image_url:
                                        urls = [url.strip() for url in post.facebook_image_url.split(",") if url.strip()]
                                        image_urls.extend(urls)

                                    if post.facebook_video_url:
                                        urls = [url.strip() for url in post.facebook_video_url.split(",") if url.strip()]
                                        video_urls.extend(urls)

                                    valid_image_urls = []
                                    for url in image_urls:
                                        try:
                                            response = requests.head(url, timeout=30)
                                            if response.status_code < 400:
                                                valid_image_urls.append(url)
                                            else:
                                                print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
                                        except Exception as e:
                                            print(f"⚠️ Error checking image URL {url}: {e}")

                                        print("✅ Final Valid Image URLs:", valid_image_urls)

                                    creds["access_token"] = decrypt_value(api.facebook_access_token)

                                    if account_type == "profile":
                                        creds["page_id"] = decrypt_value(api.facebook_page_id)

                                elif platform == "instagram":
                                    image_urls = []
                                    video_urls = []

                                    if post.insta_image_upload:
                                        base_url = "https://marketing.aussizzdesk.com/assets/img/post_img/"
                                        filenames = [name.strip() for name in post.insta_image_upload.split(",") if name.strip()]
                                        for name in filenames:
                                            full_url = f"{base_url}{name}"
                                            image_urls.append(full_url)

                                    if post.insta_image_url:
                                        urls = [url.strip() for url in post.insta_image_url.split(",") if url.strip()]
                                        image_urls.extend(urls)

                                    if post.insta_video_url:
                                        urls = [url.strip() for url in post.insta_video_url.split(",") if url.strip()]
                                        video_urls.extend(urls)

                                    valid_image_urls = []
                                    for url in image_urls:
                                        try:
                                            response = requests.head(url, timeout=30)
                                            if response.status_code < 400:
                                                valid_image_urls.append(url)
                                            else:
                                                print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
                                        except Exception as e:
                                            print(f"⚠️ Error checking image URL {url}: {e}")

                                        print("✅ Final Valid Image URLs:", valid_image_urls)

                                    creds["access_token"] = decrypt_value(api.instagram_access_token)
                                    if account_type == "profile":
                                        creds["page_id"] = decrypt_value(api.insagram_page_id)

                                elif platform == "twitter":
                                    image_urls = []
                                    video_urls = []

                                    if post.twitter_image_upload:
                                        base_url = "https://marketing.aussizzdesk.com/assets/img/post_img/"
                                        filenames = [name.strip() for name in post.twitter_image_upload.split(",") if name.strip()]
                                        for name in filenames:
                                            full_url = f"{base_url}{name}"
                                            image_urls.append(full_url)

                                    if post.twitter_image_url:
                                        urls = [url.strip() for url in post.twitter_image_url.split(",") if url.strip()]
                                        image_urls.extend(urls)

                                    if post.twitter_video_url:
                                        urls = [url.strip() for url in post.twitter_video_url.split(",") if url.strip()]
                                        video_urls.extend(urls)

                                    valid_image_urls = []
                                    for url in image_urls:
                                        try:
                                            response = requests.head(url, timeout=30)
                                            if response.status_code < 400:
                                                valid_image_urls.append(url)
                                            else:
                                                print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
                                        except Exception as e:
                                            print(f"⚠️ Error checking image URL {url}: {e}")

                                        print("✅ Final Valid Image URLs:", valid_image_urls)
                                    creds.update({
                                        "customer_key": decrypt_value(api.twitter_customer_key),
                                        "customer_secret": decrypt_value(api.twitter_customer_secret),
                                        "access_token": decrypt_value(api.twitter_access_token),
                                        "access_secret": decrypt_value(api.twitter_access_secret)
                                    })

                                elif platform == "linkedin":
                                    image_urls = []
                                    video_urls = []
                                    docs_urls = []

                                    if post.linkedin_image_upload:
                                        base_url = "https://marketing.aussizzdesk.com/assets/img/post_img/"
                                        filenames = [name.strip() for name in post.linkedin_image_upload.split(",") if name.strip()]
                                        for name in filenames:
                                            full_url = f"{base_url}{name}"
                                            image_urls.append(full_url)

                                    if post.linkedin_image_url:
                                        urls = [url.strip() for url in post.linkedin_image_url.split(",") if url.strip()]
                                        image_urls.extend(urls)

                                    if post.linkedin_video_url:
                                        urls = [url.strip() for url in post.linkedin_video_url.split(",") if url.strip()]
                                        video_urls.extend(urls)
                                    
                                    if post.linkedin_docs:
                                        base_url = "https://marketing.aussizzdesk.com/assets/img/post_document/"
                                        filenames = [name.strip() for name in post.linkedin_docs.split(",") if name.strip()]
                                        for name in filenames:
                                            full_url = f"{base_url}{name}"
                                            docs_urls.append(full_url)

                                    valid_image_urls = []
                                    for url in image_urls:
                                        try:
                                            response = requests.head(url, timeout=30)
                                            if response.status_code < 400:
                                                valid_image_urls.append(url)
                                            else:
                                                print(f"⚠️ Inaccessible image (Status {response.status_code}): {url}")
                                        except Exception as e:
                                            print(f"⚠️ Error checking image URL {url}: {e}")

                                        print("✅ Final Valid Image URLs:", valid_image_urls)
                                    creds["access_token"] = decrypt_value(api.linkedin_access_token)
                                    if account_type == "profile":
                                        creds["page_id"] = decrypt_value(api.linkedin_page_id)

                                print(f"📡 Dispatching to post function for {platform} ({account_type})")

                                if platform == "facebook":
                                    result = post_to_facebook(content, valid_image_urls, video_urls) if account_type == "page" else post_to_facebook(content, valid_image_urls, video_urls)

                                elif platform == "instagram":
                                    if valid_image_urls:
                                        result = (
                                            post_to_instagram(content, valid_image_urls)
                                            if account_type == "page"
                                            else post_to_instagram(content, valid_image_urls))
                                    elif video_urls:
                                        result = (
                                             post_video_to_instagram(content, video_urls)
                                            if account_type == "page"
                                            else  post_video_to_instagram(content, video_urls) )

                                elif platform == "twitter":
                                    result = post_to_twitter(content, valid_image_urls, video_urls) if account_type == "page" else post_to_twitter(content, valid_image_urls, video_urls)

                                elif platform == "linkedin":
                                    result = post_to_linkedin(content, valid_image_urls,video_urls,docs_urls) if account_type == "page" else post_to_linkedin_pro(content, valid_image_urls,video_urls,docs_urls)

                                else:
                                    print(f"⚠️ Unknown platform '{platform}' for ID {pid}. Skipping...")
                                    continue

                                print(f"📥 Result from {platform}: {result}")
                                platform_results.append(result)

                                if not result or result.get("status") != "success":
                                    all_success = False
                                    print(f"❌ {platform.capitalize()} post failed for ID {pid}: {result.get('message')}")

                            except Exception as e:
                                all_success = False
                                print(f"❌ Error posting to {platform} ({account_type}) for ID {pid}: {str(e)}")
                                platform_results.append({"status": "error", "platform": platform, "message": str(e)})

                    success_count = sum(1 for r in platform_results if r.get("status") == "success")
                    failed_platforms = [r.get("platform") for r in platform_results if r.get("status") != "success"]

                    if success_count == len(platforms):
                        post.posted = True
                        post.post_status = "Posted"
                        print(f"✅ Post {post.postid} marked as Posted.")
                    elif success_count > 0:
                        post.posted = True
                        post.post_status = f"Posting Error: {', '.join(failed_platforms)}"
                        print(f"⚠ Partial success: Post {post.postid} marked as Posting Error.")
                    else:
                        post.posted = False
                        post.post_status = f"Posting Error: {', '.join(failed_platforms)}"
                        print(f"❌ Post {post.postid} failed on all platforms.")

                    session.commit()

                except Exception as e:
                    print(f"❌ Error processing Post {post.postid}: {e}")

            print(f"📌 Ready Posts: {ready_posts}")
            await asyncio.sleep(30)

        finally:
            print("🧹 Closing session.")
            session.close()


if __name__ == "__main__":
    import uvicorn # type: ignore
    uvicorn.run(app, host="127.0.0.1", port=8000)
