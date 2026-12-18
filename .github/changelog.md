# Changelog

## Version 1.0

### June 2026

- Added live music cards
- Connected Google Calendar
- Added mobile menu
- Created desktop menu images
- Added menu PDF
- Redesigned homepage
- Added booking popup
- Added Facebook button

## v1.1 – SEO & Site Improvements

### Added
- Google Search Console verification
- sitemap.xml
- robots.txt
- Open Graph metadata
- Twitter/X metadata
- Favicon support

### Improved
- Homepage SEO title and description
- Menu page SEO
- Live Music page SEO
- Search engine indexing
- Social media sharing previews

## v1.2 – Site Navigation and Footer

### Changed
- Every page has the same navigation bar, pinned to the top of the screen, with the logo inside it
- Every page has the same footer
- The navigation bar, slide-out menu and footer are clear glass: each page's photo shows through them, only blurred
- The slide-out menu keeps its original clear glass look; tapping outside it closes it
- On the Live Music and Menu pages the photo stays put behind the whole page, as on the Marine page, so their titles sit on the photo instead of a solid purple band
- Larger navigation links (16px) and an outlined Contact button
- On phones held sideways, the homepage's first screen is more compact so its headline and text fit

### Accessibility
- White text on the glass has a dark halo, so it stays readable over light photos and cards
- Keyboard focus rings have a dark edge, so they show over light and dark photos
- The navigation marks the page you're on
- The Menu button announces whether the menu is open
- Keyboard focus moves into the open menu, stays there, and returns to the Menu button when it closes
- Escape closes the menu, and the page behind it can't be reached while it is open
- A menu link to a section of the same page moves keyboard focus to that section
- Section links land below the pinned bar instead of underneath it

## v1.3 – Page Titles in the Navigation Bar

### Changed
- The Live Music and Marine Forecast pages show their title, and the line under it, in the navigation bar, on top of the glass, so the title stays sharp and in view while you scroll
- On wide screens the title keeps its full size and sits in the middle of the page; on smaller screens it shrinks to fit between the logo and the links
- On phones and small laptops the title sits on a second line in the bar, without the line under it

## v1.4 – Clear Panels and Event Cards

### Changed
- The Marine Forecast panels (Today's Outlook, 7-Day River Forecast, Tide Predictions and Live Radar) are clear glass, like the navigation bar and footer: the river chart shows through, only blurred, inside a hairline edge
- The Live Music event cards are clear glass too: the sunset shows through, only blurred, inside the gold border
- The text on the panels and cards has the same dark halo as the bar, so it stays readable
- The sunrise and sunset box and the tide chart are light, see-through boxes instead of dark ones
- The panels and cards no longer have drop shadows; the gold glow when you point at an event card stays
- Browsers that can't blur show nearly solid panels and cards, so the text stays readable

## v1.5 – Footer at the Bottom of the Page

### Changed
- On a page shorter than the window, like Marine Forecast with its panels closed or Live Music on a large screen, the footer sits at the bottom of the window instead of partway up with the background showing below it
- Longer pages are unchanged: the footer comes after the content, at the end of the page

## v1.6 – New Pontoon Rentals Photo

### Changed
- The Pontoon Rentals section on the homepage shows the same view of the store and fuel dock at sunset, with the people edited out
- The photo is about 430 KB instead of 2.5 MB, so the homepage loads faster

## v1.7 – Live Music Without the Extra Heading

### Changed
- The Live Music page no longer shows "Upcoming Live Music" above the event cards, since the title in the navigation bar already says it; the first show now starts just below the bar

### Accessibility
- Each show's name is now a second-level heading, directly under the page title, so the page's headings still go in order

## v1.8 – Hero Photo Carousel and Clear Contact Card

### Added
- The homepage's main photo is now a carousel: the aerial view of the waterfront, then five new photos of the motel, its porches and the boat rentals shop, each showing for 6 seconds and fading into the next
- A small clear glass bar at the bottom right of the photo has back and forward arrows and a pause button; it stays the same size however many photos there are, and the photo holds while the mouse is over it
- Only the first photo loads with the page; each of the others loads just before it shows

### Changed
- The Contact Us card on the homepage is clear glass, like the Marine Forecast panels and Live Music cards: the river chart shows through, only blurred, inside a hairline edge
- Its text is white with the same dark halo, its title is orange like the Marine Forecast panel titles, and its orange buttons are unchanged
- The card no longer has a drop shadow; the orange glow after Call Now leads to it stays

### Accessibility
- The photos stop changing once keyboard focus reaches the arrows or the pause button, until Play is pressed
- Visitors whose device asks for reduced motion or for saving data see the first photo, and can press Play or use the arrows
- The photos don't change while the top of the page is scrolled out of view or the tab is in the background

## v1.9 – Clear Menu Cards on Phones

### Changed
- On phones and tablets, the Menu page's cards (Appetizers, Wings and the rest) are clear glass, like the Marine Forecast panels, the Live Music cards and the homepage contact card: the pavers photo shows through, only blurred, inside a hairline edge
- Their text is white with the same dark halo, and each card's title is orange, with its gold underline unchanged
- The cards no longer have a drop shadow
- On computers the page is unchanged: it still shows the printed menu's two pages

### Fixed
- On iPhones and iPads the Menu page's photo now stays put behind the page as you scroll, as it does on other phones and computers. Safari ignores the setting the page used for this, so it stretched the photo over the whole page, blurred and blocky, with the bright part of the sunset behind the middle of the menu

## v1.10 – Tide Stations on the Marine Page

### Added
- The Marine Forecast page's Tide Predictions panel has a Tide station list, so visitors can see the tides at other NOAA stations near MacRae's: Halls River Bridge, Mason Creek and Tuckers Island on the Homosassa; Ozello, Ozello North, Dixie Bay, Kings Bay, Twin Rivers Marina, Mangrove Point and Shell Island to the north; and Chassahowitzka River and Johns Island to the south
- The current tide, the next tide, the chart and the NOAA credit under it all change to the chosen station, and the page remembers the choice on that phone or computer for the next visit
- Tuckers Island, near the river mouth, is still shown until a visitor picks another station

### Changed
- Where a station's tide rises and falls less than a foot (Halls River Bridge, Ozello and Chassahowitzka River), the heights beside the chart have two decimals, so they step evenly

### Fixed
- When NOAA can't be reached, the current tide says it's unavailable, instead of "Loading current tide status..." staying up

## v1.11 – NOW Label Kept Clear of the High Tides

### Fixed
- On the Marine Forecast page's tide chart, the orange NOW label no longer sits on top of a high tide's time when the time is close to one of the highest tides. It moves down its dashed line to the first clear spot, usually just under the high tide, in a small dark tag that keeps it readable over the chart. The high tide labels stay where they are
- The rest of the time the chart is unchanged, with NOW at the top of its line

## v1.12 – Faster Hero Photos

### Changed
- The homepage's photos change every 4 seconds instead of every 6, still fading from one to the next over 1.5 seconds

### Fixed
- A photo that is slow to load no longer jumps in a moment after the one before it, when the arrows were used while it loaded. Changing photos faster made this more likely

## Unreleased – About Us Page

### Added
- A new About Us page, titled "About MacRae's of Homosassa", tells MacRae's history as a timeline, oldest first: 1882, 1917, 1919, 1932, the 1950s, the 1960s, 1993, 2010 and today, each on a clear glass card along a gold line
- Its facts come from the Citrus County Chronicle's "Dynasty in paradise" (2017) and the History & Facts page on homosassaflorida.com
- Five old photos take turns behind the page, fading from one to the next every 4 seconds, like the homepage's: the J.A. MacRae store, a 1945 postcard of Nature's Fish Bowl at Homosassa Springs, a wooden bridge, the Gator Lagoon at Homosassa Springs and MacRae's Bait House. They stay put as you scroll, on iPhones too
- Under the introduction, the same controls as the homepage's photos pause them or step back and forth through them. The photos start paused for visitors whose device asks for reduced motion or for saving data
- The page has its own title, description and sharing preview, and is listed in the sitemap

### Changed
- Every page's navigation bar and slide-out menu has an About Us link, just left of Contact
- From 961 to 1023px wide, the bar's seven links sit a little closer together, so they still fit
- On the Live Music and Marine Forecast pages, the title moves to its own line in the bar up to 1346px wide (it was 1249px), so it keeps the same room beside the extra link
- On phones held sideways, the slide-out menu's links sit a little closer together, so all seven, Contact included, fit without scrolling the menu
