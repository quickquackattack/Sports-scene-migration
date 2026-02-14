# NYSportsScene - NY High School Sports Platform

## Project Overview
**nysportsscene.com** - New York's high school sports platform featuring statewide coverage, self-hosted livestreaming, video shorts, recruiting profiles, and community engagement.

**Parent Theme**: Astra (free, WordPress.org)
**Child Theme**: `nysportsscene-child/` (in this repo)
**Local Dev**: LocalWP

---

## Plugin Stack

| Plugin | Purpose | Cost |
|--------|---------|------|
| **WpStream** | Self-hosted livestreaming, VOD, pay-per-view | ~$24/mo (Lite, 100GB) |
| **AnWP Sports Leagues** | Teams, players, games, standings, stats | Free (Premium optional) |
| **Embed Plus for YouTube** | YouTube Shorts grid gallery + live embeds | Free / $49/yr Pro |
| **WooCommerce** | PPV stream monetization, merch | Free |
| **BuddyPress** | Community profiles, activity feed | Free |
| **bbPress** | Fan forums per sport/region | Free |
| **CMB2** | Required dependency for AnWP Sports Leagues | Free |

---

## Local Development Setup (LocalWP)

### Installation
1. Download and install [LocalWP](https://localwp.com/)
2. Create a new site named `nysportsscene`
3. Choose: PHP 8.1+, MySQL 8.0+, Nginx
4. Site available at: `nysportsscene.local`
5. WordPress files at: `G:\Sportscene\nysportsscene\app\public\`
6. Site shell (WP CLI): Right-click site in LocalWP > "Open site shell"

### First-Time Setup
```
1. Open LocalWP > "+" > Create a new site
2. Site name: nysportsscene
3. Environment: Custom (PHP 8.1, Nginx, MySQL 8.0)
4. Create admin user
5. Start site > "Open site" to verify
6. Copy nysportsscene-child/ to wp-content/themes/
7. wp theme install astra --activate && wp theme activate nysportsscene-child
8. Install plugins: WpStream, AnWP Sports Leagues, CMB2, Embed Plus for YouTube
9. WP Admin > Settings > Permalinks > "Post name" > Save (flush rewrite rules)
```

---

## Child Theme Architecture

### File Structure (built)
```
nysportsscene-child/
  style.css                              # Theme header (Template: astra)
  functions.php                          # Enqueues, includes, template routing
  inc/
    custom-post-types.php                # nys_recruit, nys_stream_event CPTs + meta boxes
    taxonomies.php                       # nys_region, nys_sport, nys_graduating_class, nys_conference
    livestream.php                       # Stream shortcodes, AJAX live checker, query helpers
    recruiting.php                       # Recruit card renderer, directory shortcode, spotlight
    widgets.php                          # Custom sidebar/widget area registrations
  templates/
    single-nys_recruit.php               # Recruiting profile page
    archive-nys_recruit.php              # Recruiting directory with filters
    single-nys_stream_event.php          # Stream viewing page (player + game sidebar)
    archive-nys_stream_event.php         # Stream schedule + live + VOD archive
    page-shorts.php                      # YouTube Shorts gallery (page template)
    page-live.php                        # Live streaming hub (page template)
  template-parts/
    live-banner.php                      # "Live Now" homepage banner
    shorts-carousel.php                  # Horizontal shorts scroll widget
    player-spotlight.php                 # Featured recruit of the week
    scores-ticker.php                    # Recent scores ticker (AnWP integration)
  assets/
    css/nysportsscene.css                # Custom styles (grids, cards, layouts)
    css/live-indicator.css               # Pulsing red LIVE badge + banner styles
    js/nysportsscene.js                  # Shorts carousel drag scroll
    js/live-checker.js                   # AJAX polling for live stream status
    images/                              # Default assets (player placeholder, logo)
  anwp-sl-templates/                     # AnWP Sports Leagues template overrides (as needed)
```

### Custom Post Types
- `nys_recruit` -- Recruiting profiles (school, position, height, weight, GPA, highlight video, college offers, contact)
- `nys_stream_event` -- Stream events (stream URL, status [scheduled/live/ended], start time, VOD URL, home/away team IDs, linked game ID)

### Custom Taxonomies
- `nys_region` -- NYC, Long Island, Westchester & Hudson Valley, Capital District, Upstate, Western NY
- `nys_sport` -- Basketball, Football, Baseball, Soccer, Lacrosse, Volleyball, Track & Field, Swimming, Wrestling, Ice Hockey, Softball, Tennis
- `nys_graduating_class` -- Class of 2026-2030 (auto-generated)
- `nys_conference` -- PSAL, CHSAA, Section I through XI

### Shortcodes
- `[nys_livestream src="..." width="100%" height="480"]` -- Embed any stream
- `[nys_live_now limit="3"]` -- Show currently live streams
- `[nys_upcoming_streams limit="5"]` -- Show upcoming schedule
- `[nys_player_spotlight id="123"]` -- Featured recruit card (or random if no ID)
- `[nys_recruiting_directory sport="basketball" region="nyc" class="class-of-2028" limit="12"]` -- Filterable recruit grid

---

## Site Navigation Structure

```
Home
Sports/ (Basketball, Football, Baseball, Soccer, Lacrosse, Volleyball, Track, Swimming)
Regions/ (NYC, Long Island, Westchester/Hudson Valley, Upstate, Western NY, Capital District)
Live/ (Now Streaming, Schedule, VOD Archive)
Shorts/ (Highlight clips gallery)
Recruiting/ (Player Profiles, by graduating class)
Community/ (Forums, Polls, Fan Zone)
```

---

## Implementation Phases

### Phase 1: Foundation -- COMPLETE
Child theme scaffold with all CPTs, taxonomies, templates, shortcodes, and assets.

### Phase 2: Sports Data Layer
- Install AnWP Sports Leagues + CMB2
- Configure sports, create sample teams/players/games
- Override AnWP templates in `anwp-sl-templates/` as needed

### Phase 3: Livestreaming
- Install WpStream, connect cloud account
- Install WooCommerce for PPV
- Configure OBS/Wirecast RTMP for field broadcasting
- Test stream > VOD recording pipeline

### Phase 4: Video Shorts
- Set up YouTube channel for NYSportsScene
- Install Embed Plus for YouTube
- Workflow: stream VOD > clip highlights > upload to YouTube Shorts/TikTok/IG > auto-embed on site
- Configure Shorts gallery page

### Phase 5: Community
- Install BuddyPress + bbPress
- Create forum structure (per sport, per region, recruiting)
- Add polls, social integration

### Phase 6: Recruiting Hub
- Frontend submission form (WPForms or Gravity Forms)
- Admin review/approval workflow
- Player Spotlight homepage rotation

### Phase 7: Production Deployment
- URL search-replace, deploy child theme, install plugins on prod
- WpStream production account, SSL, caching, CDN

---

## Workflow: Local to Production

### Deploy Child Theme
```bash
# Option A: Copy child theme folder to production wp-content/themes/ via SFTP
# Option B: Git push + pull on server
cd G:\Sportscene\nysportsscene-child
git init && git add . && git commit -m "Initial child theme"
# Push to GitHub, pull on production server
```

### Full Site Migration
```bash
# In LocalWP site shell:
wp search-replace 'http://nysportsscene.local' 'https://nysportsscene.com' --all-tables
wp db export nysportsscene-backup.sql
```

---

## Key Commands (LocalWP Site Shell)

```bash
wp theme activate nysportsscene-child
wp plugin install wpstream --activate
wp plugin install youtube-embed-plus --activate
wp plugin list
wp db export backup.sql
wp search-replace 'old-url' 'new-url' --all-tables
wp post list --post_type=nys_recruit --posts_per_page=5
wp post list --post_type=nys_stream_event --posts_per_page=5
```

---

## Important Notes
- **Never edit Astra parent theme directly** -- all changes in child theme
- **Astra hooks**: Use Astra's hook system (`astra_header_after`, `astra_content_before`, etc.) for injecting custom content. See Astra Hooks docs.
- **AnWP requires CMB2** plugin as dependency
- **AnWP is one-sport-per-install** by default -- use custom statistics configurator for multi-sport
- **WpStream Lite** = 100GB/mo bandwidth. ~25-50 two-hour 720p streams per month.
- **VOD to Shorts pipeline** is a manual editorial workflow (clip, edit, upload to social platforms)
- **Database URL replacement** required when moving between local and production
- **Flush permalinks** after activating child theme (Settings > Permalinks > Save)
