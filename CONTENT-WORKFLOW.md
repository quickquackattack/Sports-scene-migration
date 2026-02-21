# NYSportsScene — Content Management Workflow

> **Quick Reference for adding and removing content across all content types.**
> Three methods: WP Admin (GUI), WP-CLI (terminal), REST API (programmatic).

---

## Content Lifecycle Overview

```
                        ┌─────────────────────────────────────────┐
                        │           CONTENT LIFECYCLE              │
                        └─────────────────────────────────────────┘

  CREATE ──────────────────────────────────────────────────────────────────► REMOVE

  [Draft] ──► [Pending Review] ──► [Published] ──► [Trash] ──► [Permanently Deleted]
                                        │
                                        ├──► [Private]     (visible to admins only)
                                        └──► [Sticky]      (pinned to top of archive)

  METHODS
  ┌───────────────┬──────────────────────────────────────────────────────────┐
  │ WP Admin      │ Browser GUI — best for one-off content, media, editing   │
  │ WP-CLI        │ Terminal commands — best for bulk ops, imports, scripts   │
  │ REST API      │ HTTP requests — best for automated feeds, integrations    │
  │ PHP Script    │ eval-file via WP-CLI — best for seeding/bulk migration   │
  └───────────────┴──────────────────────────────────────────────────────────┘
```

---

## 1. BLOG POSTS

### Lifecycle Diagram

```
  ┌──────────────────────────────────────────────────────────────────────────┐
  │                        BLOG POST WORKFLOW                                │
  └──────────────────────────────────────────────────────────────────────────┘

  ADD CONTENT
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Posts > Add New > Write > Set Category/Tags > Publish
  WP-CLI     ► wp post create --post_type=post --post_status=publish \
                 --post_title="..." --post_content="..." \
                 --tax_input='{"category":["basketball"]}'
  REST API   ► POST /wp-json/wp/v2/posts
                 { "title":"...", "content":"...", "status":"publish",
                   "categories":[4], "tags":[7] }

  EDIT CONTENT
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Posts > All Posts > Hover > Quick Edit  (title, date, status)
                                 > Edit    (full editor)
  WP-CLI     ► wp post update <ID> --post_title="New Title"
  REST API   ► PUT /wp-json/wp/v2/posts/<ID>  { "title":"..." }

  REMOVE CONTENT
  ──────────────────────────────────────────────────────────────────────────

  Step 1: Move to Trash (recoverable for 30 days)
  ─────────────────────────────────────────────────
  WP Admin   ► Posts > All Posts > Hover > Trash
               OR: check boxes > Bulk Actions > Move to Trash > Apply
  WP-CLI     ► wp post delete <ID>               # Moves to trash
               wp post delete <ID> <ID> <ID>     # Bulk trash by IDs
               wp post list --post_type=post --post_status=publish \
                  --format=ids | xargs wp post delete  # Trash ALL posts

  Step 2: Permanent Delete (NOT recoverable)
  ─────────────────────────────────────────────
  WP Admin   ► Posts > All Posts > Screen: Trash > Empty Trash
               OR: check boxes > Bulk Actions > Delete Permanently > Apply
  WP-CLI     ► wp post delete <ID> --force        # Skip trash, delete now
               wp post delete $(wp post list \
                  --post_type=post \
                  --post_status=trash \
                  --format=ids) --force            # Purge entire trash

  REST API   ► DELETE /wp-json/wp/v2/posts/<ID>          # Move to trash
               DELETE /wp-json/wp/v2/posts/<ID>?force=true  # Permanent

  BULK DELETE BY CATEGORY (WP-CLI)
  ─────────────────────────────────────────────
  # Delete all posts in "basketball" category
  wp post delete $(wp post list \
     --post_type=post \
     --category_name=basketball \
     --posts_per_page=-1 \
     --format=ids) --force

  BULK DELETE BY DATE (WP-CLI)
  ─────────────────────────────────────────────
  # Delete posts older than 2024-01-01
  wp post list --post_type=post \
     --date_query='[{"before":"2024-01-01"}]' \
     --format=ids | xargs wp post delete --force
```

---

## 2. RECRUITING PROFILES (nys_recruit)

### Lifecycle Diagram

```
  ┌──────────────────────────────────────────────────────────────────────────┐
  │                    RECRUITING PROFILE WORKFLOW                           │
  └──────────────────────────────────────────────────────────────────────────┘

  ADD CONTENT
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Recruiting > Add New Profile
               Fill: Player Name, School, Position, Height, Weight, GPA,
                     Highlight Video URL, College Offers, Contact Email
               Set Taxonomies: Sport, Region, Graduating Class, Conference
               Publish

  WP-CLI (single profile)
  ─────────────────────────
  wp post create \
     --post_type=nys_recruit \
     --post_status=publish \
     --post_title="Marcus Johnson" \
     --post_content="6'4 shooting guard from Bronx, NY"

  # Then add meta fields:
  wp post meta add <ID> nys_school "DeWitt Clinton HS"
  wp post meta add <ID> nys_position "Shooting Guard"
  wp post meta add <ID> nys_height "6'4\""
  wp post meta add <ID> nys_weight "190"
  wp post meta add <ID> nys_gpa "3.4"
  wp post meta add <ID> nys_highlight_url "https://youtube.com/watch?v=..."
  wp post meta add <ID> nys_college_offers "Syracuse, Fordham, Wagner"
  wp post meta add <ID> nys_contact_email "coach@school.edu"

  # Add taxonomies:
  wp post term add <ID> nys_sport basketball
  wp post term add <ID> nys_region nyc
  wp post term add <ID> nys_graduating_class class-of-2027
  wp post term add <ID> nys_conference psal

  REST API (single profile)
  ──────────────────────────
  POST /wp-json/wp/v2/nys_recruit
  {
    "title":   "Marcus Johnson",
    "content": "6'4 shooting guard from Bronx, NY",
    "status":  "publish",
    "nys_sport":            [<term_id>],
    "nys_region":           [<term_id>],
    "nys_graduating_class": [<term_id>],
    "meta": {
      "nys_school":         "DeWitt Clinton HS",
      "nys_position":       "Shooting Guard",
      "nys_height":         "6'4\"",
      "nys_weight":         "190",
      "nys_gpa":            "3.4",
      "nys_highlight_url":  "https://youtube.com/watch?v=...",
      "nys_college_offers": "Syracuse, Fordham, Wagner",
      "nys_contact_email":  "coach@school.edu"
    }
  }

  BULK IMPORT (PHP eval-file via WP-CLI)
  ────────────────────────────────────────
  # Create import-recruits.php, then run:
  wp eval-file import-recruits.php

  # Sample import-recruits.php:
  # <?php
  # $recruits = [
  #   ['name'=>'Marcus Johnson', 'school'=>'DeWitt Clinton HS', ...],
  #   ['name'=>'Jaylen Smith',   'school'=>'Bishop Loughlin',   ...],
  # ];
  # foreach ($recruits as $r) {
  #   $id = wp_insert_post(['post_type'=>'nys_recruit',
  #                         'post_title'=>$r['name'],
  #                         'post_status'=>'publish']);
  #   update_post_meta($id, 'nys_school', $r['school']);
  # }

  REMOVE CONTENT
  ──────────────────────────────────────────────────────────────────────────

  Single profile — trash:
  wp post delete <ID>

  Single profile — permanent:
  wp post delete <ID> --force

  All profiles for a graduating class (e.g., Class of 2025 — they've graduated):
  wp post delete $(wp post list \
     --post_type=nys_recruit \
     --tax_query='[{"taxonomy":"nys_graduating_class","field":"slug","terms":"class-of-2025"}]' \
     --format=ids) --force

  All profiles for a sport:
  wp post delete $(wp post list \
     --post_type=nys_recruit \
     --tax_query='[{"taxonomy":"nys_sport","field":"slug","terms":"football"}]' \
     --format=ids) --force

  All profiles (full wipe):
  wp post delete $(wp post list \
     --post_type=nys_recruit \
     --posts_per_page=-1 \
     --format=ids) --force

  REST API — permanent delete:
  DELETE /wp-json/wp/v2/nys_recruit/<ID>?force=true

  ARCHIVE WORKFLOW (recommended over deletion)
  ──────────────────────────────────────────────────────────────────────────
  Instead of deleting old profiles, set status to "private":
  wp post update <ID> --post_status=private

  # Archive entire graduating class:
  for id in $(wp post list --post_type=nys_recruit \
     --tax_query='[{"taxonomy":"nys_graduating_class","field":"slug","terms":"class-of-2025"}]' \
     --format=ids); do
     wp post update $id --post_status=private
  done
```

---

## 3. STREAM EVENTS (nys_stream_event)

### Lifecycle Diagram

```
  ┌──────────────────────────────────────────────────────────────────────────┐
  │                      STREAM EVENT WORKFLOW                               │
  └──────────────────────────────────────────────────────────────────────────┘

  STATUS FLOW
  ─────────────────────────────────────────────────────────────────────────
  [scheduled] ──► [live] ──► [ended] ──► [trash] ──► [permanently deleted]
       │               │          │
       │               │          └──► Attach VOD URL (nys_vod_url)
       │               └──────────────► Auto-detected by live-checker.js
       └──────────────────────────────► Can be cancelled (trash the post)

  ADD CONTENT
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Stream Events > Add New
               Fill: Event Title (e.g. "Boys Basketball: Lincoln vs. Franklin")
               Meta: Stream URL, Status (scheduled), Start Time
               Publish when ready

  WP-CLI
  ────────
  wp post create \
     --post_type=nys_stream_event \
     --post_status=publish \
     --post_title="Boys Basketball: Lincoln vs. Franklin" \
     --post_date="2026-03-15 19:00:00"

  wp post meta add <ID> nys_stream_url "rtmp://stream.nysportsscene.com/live/abc123"
  wp post meta add <ID> nys_stream_status "scheduled"
  wp post meta add <ID> nys_start_time "2026-03-15 19:00:00"
  wp post meta add <ID> nys_home_team_id "42"
  wp post meta add <ID> nys_away_team_id "87"
  wp post meta add <ID> nys_chat_room_arn "arn:aws:ivschat:..."
  wp post meta add <ID> nys_chat_endpoint "https://edge.ivschat.us-east-1.amazonaws.com"

  REST API
  ─────────
  POST /wp-json/wp/v2/nys_stream_event
  {
    "title":  "Boys Basketball: Lincoln vs. Franklin",
    "status": "publish",
    "meta": {
      "nys_stream_url":    "rtmp://stream.nysportsscene.com/live/abc123",
      "nys_stream_status": "scheduled",
      "nys_start_time":    "2026-03-15 19:00:00",
      "nys_home_team_id":  "42",
      "nys_away_team_id":  "87"
    }
  }

  UPDATE STREAM STATUS (go live / end stream)
  ──────────────────────────────────────────────────────────────────────────
  # Mark as LIVE:
  wp post meta update <ID> nys_stream_status "live"

  # Mark as ENDED + attach VOD:
  wp post meta update <ID> nys_stream_status "ended"
  wp post meta update <ID> nys_vod_url "https://youtube.com/watch?v=..."

  # REST API — go live:
  PUT /wp-json/wp/v2/nys_stream_event/<ID>
  { "meta": { "nys_stream_status": "live" } }

  REMOVE CONTENT
  ──────────────────────────────────────────────────────────────────────────

  Cancel/remove a single scheduled event:
  wp post delete <ID>              # Trash
  wp post delete <ID> --force      # Permanent

  Remove all ended streams older than 90 days:
  wp post delete $(wp post list \
     --post_type=nys_stream_event \
     --meta_key=nys_stream_status \
     --meta_value=ended \
     --date_query='[{"before":"90 days ago"}]' \
     --format=ids) --force

  Remove all scheduled events (cancelled season):
  wp post delete $(wp post list \
     --post_type=nys_stream_event \
     --meta_key=nys_stream_status \
     --meta_value=scheduled \
     --format=ids) --force

  REST API — permanent delete:
  DELETE /wp-json/wp/v2/nys_stream_event/<ID>?force=true
```

---

## 4. TAXONOMIES (Regions, Sports, Classes, Conferences)

```
  ADD TERMS
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Recruiting > Sports / Regions / etc. > Add New Term
  WP-CLI     ► wp term create nys_sport "Bowling" --slug=bowling
               wp term create nys_region "Staten Island" --slug=staten-island
               wp term create nys_graduating_class "Class of 2031" --slug=class-of-2031

  REMOVE TERMS
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Recruiting > Sports > hover term > Delete
  WP-CLI     ► wp term delete nys_sport <term_id>
               wp term delete nys_graduating_class <term_id>

  LIST ALL TERMS (useful before bulk deleting)
  WP-CLI     ► wp term list nys_sport --fields=term_id,name,slug,count
               wp term list nys_graduating_class --fields=term_id,name,count
```

---

## 5. MEDIA LIBRARY

```
  ADD MEDIA
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Media > Add New > Upload files
  WP-CLI     ► wp media import /path/to/photo.jpg \
                  --post_id=<ID> \
                  --title="Marcus Johnson - DeWitt Clinton" \
                  --featured_image

  BULK IMPORT IMAGES
  ── ─────────────────────────────────────────────────────────────────────
  # Import all JPGs in a folder:
  wp media import /path/to/photos/*.jpg

  REMOVE MEDIA
  ──────────────────────────────────────────────────────────────────────────
  WP Admin   ► Media > Library > Select > Delete Permanently
  WP-CLI     ► wp post delete <attachment_id> --force

  # Delete all unattached media (orphaned files):
  wp post delete $(wp post list \
     --post_type=attachment \
     --post_status=inherit \
     --meta_query='[{"key":"_wp_attachment_image_alt","compare":"NOT EXISTS"}]' \
     --format=ids) --force
```

---

## 6. QUICK REFERENCE CHEAT SHEET

```
  ┌─────────────────────────────────────────────────────────────────────┐
  │                    NYSportsScene WP-CLI Cheat Sheet                  │
  └─────────────────────────────────────────────────────────────────────┘

  LIST CONTENT
  ─────────────────────────────────────────────────────────────────────
  wp post list --post_type=post              --posts_per_page=20
  wp post list --post_type=nys_recruit       --posts_per_page=20
  wp post list --post_type=nys_stream_event  --posts_per_page=20
  wp post list --post_type=nys_stream_event  --meta_key=nys_stream_status --meta_value=live

  COUNT CONTENT
  ─────────────────────────────────────────────────────────────────────
  wp post list --post_type=nys_recruit --format=count
  wp post list --post_type=nys_stream_event --format=count

  SEARCH CONTENT
  ─────────────────────────────────────────────────────────────────────
  wp post list --post_type=nys_recruit --search="Johnson"
  wp post list --post_type=nys_stream_event --search="Lincoln"

  TRASH SINGLE POST
  ─────────────────────────────────────────────────────────────────────
  wp post delete <ID>

  PERMANENTLY DELETE SINGLE POST
  ─────────────────────────────────────────────────────────────────────
  wp post delete <ID> --force

  BULK DELETE ALL OF A TYPE
  ─────────────────────────────────────────────────────────────────────
  wp post delete $(wp post list --post_type=nys_recruit --format=ids) --force

  FLUSH PERMALINKS (after CPT changes)
  ─────────────────────────────────────────────────────────────────────
  wp rewrite flush --hard

  EXPORT DATABASE BACKUP
  ─────────────────────────────────────────────────────────────────────
  wp db export backup-$(date +%Y%m%d).sql

  CHECK PLUGIN STATUS
  ─────────────────────────────────────────────────────────────────────
  wp plugin list

  REGENERATE THUMBNAILS
  ─────────────────────────────────────────────────────────────────────
  wp media regenerate --yes

  ┌─────────────────────────────────────────────────────────────────────┐
  │                    REST API Quick Reference                          │
  │                    Base: https://nysportsscene.local/wp-json/wp/v2/  │
  └─────────────────────────────────────────────────────────────────────┘

  ENDPOINT                   METHOD   ACTION
  ─────────────────────────────────────────────────────────────────────
  /posts                     GET      List blog posts
  /posts                     POST     Create blog post
  /posts/<id>                PUT      Update blog post
  /posts/<id>                DELETE   Trash blog post
  /posts/<id>?force=true     DELETE   Permanently delete blog post

  /nys_recruit               GET      List recruit profiles
  /nys_recruit               POST     Create recruit profile
  /nys_recruit/<id>          PUT      Update recruit profile
  /nys_recruit/<id>?force=true DELETE Permanently delete profile

  /nys_stream_event          GET      List stream events
  /nys_stream_event          POST     Create stream event
  /nys_stream_event/<id>     PUT      Update/go live/end stream
  /nys_stream_event/<id>?force=true DELETE Permanently delete event

  AUTHENTICATION
  ─────────────────────────────────────────────────────────────────────
  1. WP Admin > Users > Profile > Application Passwords > Generate
  2. Use HTTP Basic Auth: username + application password
  curl -X POST https://nysportsscene.local/wp-json/wp/v2/posts \
    -u "admin:xxxx xxxx xxxx xxxx xxxx xxxx" \
    -H "Content-Type: application/json" \
    -d '{"title":"Test","status":"publish"}'
```

---

## 7. SAFE DELETE WORKFLOW (Recommended Process)

```
  ┌──────────────────────────────────────────────────────────────────────┐
  │   BEFORE deleting any content, follow this safety checklist:         │
  └──────────────────────────────────────────────────────────────────────┘

  Step 1: BACKUP
  ──────────────
  wp db export backup-before-delete-$(date +%Y%m%d-%H%M).sql
  (Run this in LocalWP site shell every time before a bulk delete)

  Step 2: DRY RUN — list what will be deleted FIRST
  ──────────────────────────────────────────────────
  # Preview what would be deleted (no actual deletion):
  wp post list --post_type=nys_recruit \
     --tax_query='[{"taxonomy":"nys_graduating_class","field":"slug","terms":"class-of-2025"}]' \
     --fields=ID,post_title,post_status \
     --format=table

  Step 3: TRASH (soft delete — 30 day recovery window)
  ──────────────────────────────────────────────────────
  wp post delete $(wp post list \
     --post_type=nys_recruit \
     --format=ids)
  # Posts move to trash. Recoverable via WP Admin > Trash.

  Step 4: VERIFY TRASH
  ──────────────────────────────────────────────────────
  wp post list --post_type=nys_recruit --post_status=trash --format=count

  Step 5: PERMANENT DELETE (only after confirming trash is correct)
  ──────────────────────────────────────────────────────────────────
  wp post delete $(wp post list \
     --post_type=nys_recruit \
     --post_status=trash \
     --format=ids) --force

  ⚠️  --force bypasses trash and is NOT reversible. Always backup first.
```

---

## 8. COMMON SCENARIOS

```
  SCENARIO                              COMMAND
  ──────────────────────────────────────────────────────────────────────
  Season ended — archive all streams    wp post update $(wp post list \
                                           --post_type=nys_stream_event \
                                           --meta_key=nys_stream_status \
                                           --meta_value=ended \
                                           --format=ids) \
                                           --post_status=private

  Graduating class ages out             wp post delete $(wp post list \
                                           --post_type=nys_recruit \
                                           --tax_query='[{"taxonomy":"nys_graduating_class",\
                                             "field":"slug","terms":"class-of-2025"}]' \
                                           --format=ids) --force

  Remove test/dummy content             wp post delete $(wp post list \
                                           --search="TEST" \
                                           --format=ids) --force

  Unpublish all posts (maintenance)     wp post list --post_status=publish \
                                           --format=ids | \
                                           xargs -I {} wp post update {} \
                                           --post_status=draft

  Re-publish all drafts                 wp post list --post_status=draft \
                                           --format=ids | \
                                           xargs -I {} wp post update {} \
                                           --post_status=publish

  Find posts with broken meta           wp post list --post_type=nys_recruit \
                                           --meta_query='[{"key":"nys_school",\
                                             "compare":"NOT EXISTS"}]' \
                                           --fields=ID,post_title
```

---

*Last updated: 2026-02-20 | NYSportsScene Child Theme v1.0.0*
