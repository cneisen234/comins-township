@AGENTS.md

# Comins Township

Started from Kindling's skeleton. The parts in `components/` and `lib/` are the only ones of their kind: use them, and
extend them there.

## The skeleton is not a design

The header, the phone menu and the footer are arranged the same on every site (`app/frame.css`): keep that, and give
them this business's look.

Nothing else was decided, not how it looks and not where it stands. What the browser shows before the design is only the
order the code happens to be in. **Never take a look, a layout, an order or a size from it.** Design from the business,
as if the skeleton weren't there, then change the parts' markup to fit the design.

Keep what a part does: its names for screen readers, the keyboard, its states, its checks and its saving.

## Decided for this site

- **We keep their brand** (Chris, 2026-12-30): the turkey logo and its colors. Nothing of the look comes from their current
  site.
- **Fonts** (Chris, 2026-12-30): Berkshire Swash for headlines, Vollkorn for headings, Rancho for the hand-lettered accent,
  Nunito for body text. The word "Comins" in the logo stays their own lettering: no font matches it.
- **Colors, tan leads** (Chris, 2026-12-30), measured from the 960 x 960 turkey on their Facebook page:
  - Tan `#c9b696`: the lead, for the big fields. Its text is maroon: white on it can't be read.
  - Maroon `#632532`: headlines and buttons.
  - Beak `#e7decf`: the second field.
  - Rose `#976669`: hand lettering and field borders.
  - Page `#fffdf9`, body text `#32191e`, secondary text `#6a4a4d`. Their cream `#f2e6be` is there if it's needed.
- **The unique element is three pieces working as one** (Chris, 2026-12-30: "this looks really amazing. I love it"):
  - **The fan leads.** The logo's turkey with its tail: fanned when the office is open, folded when it's closed, with who's
    in and until when beside it.
  - **The one line.** The turkey's outline becomes the section's edge, runs down the page, draws itself as people scroll,
    and ends as the feather tips along the footer.
  - **Turkey Tracks,** the quilt block, is the pattern. (Claude's suggestion, not decided: keep it off the screen where the fan is.)
  - Nothing loops. The tail moves only when open or closed changes.
- **Christmas in Fairview, on the Events page, has no photo** (Chris, 2026-12-30). There, the one line becomes a string of
  Christmas lights, drawn like the logo, with bulbs in the site's colors. They stay still: no blinking. The photos on
  Facebook are credited to a photographer, so they're not ours to use.
- **The approved preview and the traced logo** are in
  `~/.claude/projects/-Users-christopherneisen-Desktop-client-websites-comins-township/approved-design/`. The layout there
  was only a stage for the pieces, not the site's design.
- **Photos** (`public/photos/`): from the township's Facebook page, sent by Chris on 2026-12-30, some close to 5 years old.
  `township-hall.webp` is from Wikimedia Commons ("Comins Township Hall (Oscoda), MI.jpg", 2020, CC0: no credit needed).
  Before a real launch, the township confirms it may use the ones with recognizable people: `harvest-festival.webp`
  (children) and `township-office.webp`.
- **Pages:** Home, Meetings, Services, Hall & Park, Events and Contact, all approved by Chris on 2026-12-30.
- **Share picture** (`app/opengraph-image.png`): the whole fan, the lettering, the one line and the feather edge, 2026-12-30.
- **Before a real launch:**
  - `lib/comins-township.ts`: `isDemo: false`, and the real phone, email and address in place of everything marked `// DEMO`.
  - Vercel: the reCAPTCHA keys and the SendGrid settings named in `.env.example`.
  - Pay online links to the township's payment page (`components/pay-online.tsx`).
  - The contest form only opens while they take entries.
  - Accessibility was promised to them. The pages passed the full check on 2026-12-30; still to do are a real screen
    reader and the PDFs. Of the 114 linked, 8 are scans with no text a screen reader can read (ordinances 1, 2 and 3 and
    policy 121 among them), 26 have text but no tags, and 80 have tags nobody has checked.
  - Their PDFs move here from cominstwp.com and are made accessible. If the site takes over that address, its old pages
    (`hall.html`, `taxes.html` and the rest) lead to the new ones.
  - The township confirms the two photos with recognizable people.
- **Logo sources:** the turkey is their Facebook profile picture. The clearest lettering is the picture inside
  `polices/T. Hall Rental Form.pdf` on cominstwp.com.
