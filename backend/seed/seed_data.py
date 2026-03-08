"""
Run from backend/ directory:
    python seed/seed_data.py
"""
import asyncio
import sys
import os

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from sqlalchemy import select
from database import AsyncSessionLocal, init_db
from models.taxonomy import Sport, Region, Conference, GraduatingClass
from models.post import Post
from models.stream import StreamEvent
from models.recruit import Recruit
from datetime import datetime, timezone, timedelta

SPORTS = [
    ("Basketball", "basketball"),
    ("Football", "football"),
    ("Baseball", "baseball"),
    ("Soccer", "soccer"),
    ("Lacrosse", "lacrosse"),
    ("Volleyball", "volleyball"),
    ("Track & Field", "track-field"),
    ("Swimming", "swimming"),
    ("Wrestling", "wrestling"),
    ("Ice Hockey", "ice-hockey"),
    ("Softball", "softball"),
    ("Tennis", "tennis"),
]

REGIONS = [
    ("NYC", "nyc"),
    ("Long Island", "long-island"),
    ("Westchester & Hudson Valley", "westchester-hudson-valley"),
    ("Capital District", "capital-district"),
    ("Upstate", "upstate"),
    ("Western NY", "western-ny"),
]

CONFERENCES = [
    ("PSAL", "psal"),
    ("CHSAA", "chsaa"),
    ("Section I", "section-i"),
    ("Section II", "section-ii"),
    ("Section III", "section-iii"),
    ("Section IV", "section-iv"),
    ("Section V", "section-v"),
    ("Section VI", "section-vi"),
    ("Section VII", "section-vii"),
    ("Section VIII", "section-viii"),
    ("Section IX", "section-ix"),
    ("Section X", "section-x"),
    ("Section XI", "section-xi"),
]

CLASSES = [
    ("Class of 2026", "class-of-2026", 2026),
    ("Class of 2027", "class-of-2027", 2027),
    ("Class of 2028", "class-of-2028", 2028),
    ("Class of 2029", "class-of-2029", 2029),
    ("Class of 2030", "class-of-2030", 2030),
]


async def seed():
    await init_db()

    async with AsyncSessionLocal() as db:
        # Skip if already seeded
        existing = (await db.execute(select(Sport))).first()
        if existing:
            print("OK: Database already seeded, skipping.")
            return

        # Taxonomy
        sport_map = {}
        for name, slug in SPORTS:
            s = Sport(name=name, slug=slug)
            db.add(s)
            sport_map[slug] = s

        region_map = {}
        for name, slug in REGIONS:
            r = Region(name=name, slug=slug)
            db.add(r)
            region_map[slug] = r

        conf_map = {}
        for name, slug in CONFERENCES:
            c = Conference(name=name, slug=slug)
            db.add(c)
            conf_map[slug] = c

        class_map = {}
        for name, slug, year in CLASSES:
            g = GraduatingClass(name=name, slug=slug, year=year)
            db.add(g)
            class_map[slug] = g

        await db.flush()

        # Posts
        posts_data = [
            {
                "title": "Madison Square Garden Hosts PSAL Basketball City Championships",
                "slug": "psal-basketball-city-championships-msg",
                "excerpt": "The annual showcase drew 8,000 fans as top city programs competed for borough titles.",
                "category": "Basketball",
                "author": "NYSportsScene Staff",
                "thumbnail_url": "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800",
                "sport_id": None,
                "region_id": None,
            },
            {
                "title": "Long Island Lacrosse: Ward Melville Looks to Repeat as State Champions",
                "slug": "long-island-lacrosse-ward-melville-state-championship",
                "excerpt": "The Patriots return six All-State players from last year's dominant run through Section XI.",
                "category": "Lacrosse",
                "author": "NYSportsScene Staff",
                "thumbnail_url": "https://images.unsplash.com/photo-1629904853716-f0bc54eea481?w=800",
                "sport_id": None,
                "region_id": None,
            },
            {
                "title": "Section II Football Preview: Who Will Challenge Christian Brothers Academy?",
                "slug": "section-ii-football-preview-christian-brothers",
                "excerpt": "CBA enters the season ranked No. 1 in the Capital District but faces a tough schedule.",
                "category": "Football",
                "author": "NYSportsScene Staff",
                "thumbnail_url": "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800",
                "sport_id": None,
                "region_id": None,
            },
            {
                "title": "2026 Basketball Recruiting: Top NYC Guards to Watch This Spring",
                "slug": "2026-basketball-recruiting-top-nyc-guards",
                "excerpt": "Five New York City point guards who are drawing major Division I interest.",
                "category": "Recruiting",
                "author": "NYSportsScene Staff",
                "thumbnail_url": "https://images.unsplash.com/photo-1574623452334-1e0ac2b3ccb4?w=800",
                "sport_id": None,
                "region_id": None,
            },
            {
                "title": "Upstate Wrestling: Chenango Forks Wins Section IV Dual Meet Title",
                "slug": "upstate-wrestling-chenango-forks-section-iv",
                "excerpt": "The Blue Devils continue their dynasty with a sixth consecutive sectional championship.",
                "category": "Wrestling",
                "author": "NYSportsScene Staff",
                "thumbnail_url": "https://images.unsplash.com/photo-1598575468023-85c2e18a78b4?w=800",
                "sport_id": None,
                "region_id": None,
            },
        ]

        for p in posts_data:
            db.add(Post(**p, status="published", published_at=datetime.now(timezone.utc)))

        await db.flush()

        # Streams
        now = datetime.now(timezone.utc)
        streams_data = [
            {
                "title": "Boys Basketball: Christ the King vs. Archbishop Molloy",
                "slug": "bball-christ-king-vs-molloy-live",
                "stream_url": "https://fcc3ddae59ed.us-west-2.playback.live-video.net/api/video/v1/us-west-2.893648527354.channel.DmumNckWFTqz.m3u8",
                "status": "live",
                "start_time": now - timedelta(minutes=30),
                "home_team": "Christ the King",
                "away_team": "Archbishop Molloy",
                "thumbnail_url": "https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800",
                "description": "CHSAA AA Quarterfinal — Live from Christ the King Regional High School, Queens, NY.",
            },
            {
                "title": "Girls Volleyball: Manhasset vs. Great Neck South",
                "slug": "volleyball-manhasset-vs-great-neck-south",
                "stream_url": "",
                "status": "scheduled",
                "start_time": now + timedelta(hours=2),
                "home_team": "Manhasset",
                "away_team": "Great Neck South",
                "thumbnail_url": "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800",
                "description": "Section VIII Volleyball Finals — Long Island Championship matchup.",
            },
            {
                "title": "Football State Final: Westhill vs. Chenango Forks",
                "slug": "football-state-final-westhill-chenango-forks",
                "stream_url": "https://fcc3ddae59ed.us-west-2.playback.live-video.net/api/video/v1/us-west-2.893648527354.channel.DmumNckWFTqz.m3u8",
                "vod_url": "https://fcc3ddae59ed.us-west-2.playback.live-video.net/api/video/v1/us-west-2.893648527354.channel.DmumNckWFTqz.m3u8",
                "status": "ended",
                "start_time": now - timedelta(days=3),
                "home_team": "Westhill",
                "away_team": "Chenango Forks",
                "thumbnail_url": "https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=800",
                "description": "Class B State Football Championship from the Carrier Dome, Syracuse, NY.",
            },
        ]

        for s in streams_data:
            db.add(StreamEvent(**s))

        await db.flush()

        # Recruits
        recruits_data = [
            {
                "name": "Marcus Thompson",
                "slug": "marcus-thompson",
                "school": "Christ the King Regional High School",
                "position": "Point Guard",
                "height": "6'2\"",
                "weight": "185 lbs",
                "highlight_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                "offers": "Syracuse, St. John's, Fordham, Seton Hall",
                "bio": "Elite floor general with exceptional court vision and a reliable mid-range jumper. Led CTK to the CHSAA AA semi-finals.",
                "status": "approved",
            },
            {
                "name": "Destiny Williams",
                "slug": "destiny-williams",
                "school": "Nazareth Regional High School",
                "position": "Small Forward",
                "height": "6'0\"",
                "weight": "160 lbs",
                "highlight_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                "offers": "UConn, Villanova, Notre Dame",
                "bio": "Versatile wing who can guard multiple positions. Two-time All-CHSAA selection.",
                "status": "approved",
            },
            {
                "name": "James Kowalski",
                "slug": "james-kowalski",
                "school": "Sachem East High School",
                "position": "Pitcher / Shortstop",
                "height": "6'3\"",
                "weight": "200 lbs",
                "highlight_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                "offers": "Stony Brook, Hofstra, Army",
                "bio": "Two-way talent clocking 91 MPH on the mound. Hit .420 with 6 HR as a junior.",
                "status": "approved",
            },
            {
                "name": "Aaliyah Johnson",
                "slug": "aaliyah-johnson",
                "school": "Cardinal Spellman High School",
                "position": "Midfielder",
                "height": "5'7\"",
                "weight": "140 lbs",
                "highlight_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                "offers": "Columbia, Cornell, Fordham",
                "bio": "Dominant force in CHSAA soccer. US Youth National Team pool player for 2027 cycle.",
                "status": "approved",
            },
            {
                "name": "Tyler Rodriguez",
                "slug": "tyler-rodriguez",
                "school": "Poly Prep Country Day School",
                "position": "Linebacker",
                "height": "6'1\"",
                "weight": "225 lbs",
                "highlight_url": "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
                "offers": "Army, Navy, Colgate, Holy Cross",
                "bio": "High-motor linebacker with 12 sacks in 2024. Team captain and honor roll student.",
                "status": "pending",
            },
        ]

        for r in recruits_data:
            db.add(Recruit(**r))

        await db.commit()
        print("OK: Seed data inserted: sports, regions, conferences, classes, posts, streams, recruits")


if __name__ == "__main__":
    asyncio.run(seed())
