# INFOQUEST 2K26

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full event website for INFOQUEST 2K26, an ECE tech fest organized by JB Institute of Engineering & Technology
- Hero section with neon glowing title, subtitle, tagline, and two CTA buttons
- About section with tech fest description and animated icons
- Technical Events section with glassmorphism cards for TECH-WAVE and CIRCUIT SPRINT
- Non-Technical Events section with WAR ZONE and MEME MAKING cards
- Event Details section (date: 16th March, venue: Admin Block JBIET)
- Coordinators section with faculty and student coordinator contact info
- Registration section with online form (name, college, phone, event selection, team members, submit)
- Backend: store event registrations with name, college, phone, event, team members

### Modify
- None

### Remove
- None

## Implementation Plan
1. Backend: Motoko canister to store and retrieve event registrations
2. Frontend: Multi-section single-page website with all required sections
   - Hero: Animated circuit/chip background, large neon title, subtitle, tagline, CTA buttons
   - About: Description, animated tech icons (chip, antenna, oscilloscope, drone)
   - Technical Events: Glass card grid with TECH-WAVE (fee 149, team 3) and CIRCUIT SPRINT (fee 99, team 3) with sub-events listed
   - Non-Technical Events: WAR ZONE (fee 299, team 4), MEME MAKING (fee 49, animated emoji)
   - Event Details: Date and venue with icon
   - Coordinators: Faculty + student coordinator cards with phone numbers
   - Registration Form: Name, College, Phone, Event dropdown, Team Members, neon glow submit button
3. All sections fully responsive (mobile, tablet, desktop)
4. Smooth scroll, subtle animations, hover glow effects on cards and buttons
