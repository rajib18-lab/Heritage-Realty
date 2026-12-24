# CLAUDE.md — Real Estate Website Project

## 1. Project Overview

Project type: Modern Real Estate Website

Goal:
Build a lightweight, premium, trustworthy, lead-generation-focused real estate website for showcasing properties and converting visitors into WhatsApp enquiries.

The website should NOT feel like a heavy real-estate portal such as a large marketplace.

It should feel like a professional real estate agency / property consultant website:
- Clean
- Premium
- Modern
- Fast
- Trustworthy
- Easy to navigate
- Mobile-first
- Conversion focused

Primary conversion:
WhatsApp enquiry.

Secondary conversions:
- Call
- Property enquiry form
- Schedule a site visit
- Property details / brochure request

---

## 2. Design Direction

### Overall Style

Use a modern editorial/luxury real-estate aesthetic.

The design should use:
- Large property photography
- Strong typography
- Generous whitespace
- Clean cards
- Subtle shadows
- Soft borders
- Elegant micro-interactions
- Clear CTAs
- Minimal visual clutter

Do NOT create:
- Overly flashy animations
- Excessive gradients
- Too many colors
- Glassmorphism everywhere
- Huge rounded cards everywhere
- Unnecessary carousels
- Heavy dashboard-style UI on the public website

The website should look expensive without being complicated.

---

## 3. Suggested Color Palette

Use this as the default design system unless the project owner explicitly changes it.

Primary:
- Deep Charcoal: #171717

Secondary:
- Warm Ivory: #F8F6F1

Accent:
- Muted Gold: #B89452

Supporting:
- Soft Beige: #EDE7DC
- White: #FFFFFF
- Text Gray: #666666
- Border Gray: #E5E1DA
- Success/WhatsApp Green: #25D366

Use the gold accent carefully for:
- Important labels
- Small decorative details
- Active states
- Premium CTAs
- Icons
- Highlights

Do not make the entire website gold.

---

## 4. Typography

Use a premium pairing.

Preferred:
- Headings: Playfair Display
- Body/UI: Inter

Alternative if project constraints require:
- Headings: DM Serif Display
- Body/UI: Inter

Typography hierarchy must be clear.

Example:
- H1: bold, large, editorial
- H2: strong section heading
- H3: property/card heading
- Body: highly readable
- Small text: metadata only

Avoid excessive font weights.

Use responsive typography with clamp() where appropriate.

---

## 5. Responsive Design

The website MUST be fully responsive.

Design mobile-first.

Test at:
- 320px
- 375px
- 390px
- 414px
- 768px
- 1024px
- 1280px
- 1440px+

Mobile requirements:
- No horizontal overflow
- Thumb-friendly buttons
- Easy-to-use filters
- Sticky/floating WhatsApp CTA
- Readable typography
- Proper image aspect ratios
- Navigation must work without awkward scrolling

Do not simply shrink the desktop layout.

Re-design sections where necessary for mobile.

---

## 6. Recommended Tech Stack

Frontend:
- React
- Vite
- JavaScript
- Tailwind CSS

Routing:
- React Router

Icons:
- Lucide React or another lightweight icon library

Backend:
- Node.js
- Express.js

Database:
- MongoDB

Authentication:
- JWT if authentication is required

Do not install dependencies unless they are actually needed.

---

## 7. Website Pages

### Public Pages

1. Home
2. Properties
3. Property Details
4. About Us
5. Services
6. Contact
7. Optional: Blog / Property Guides

Keep the initial version focused.

Do not build unnecessary pages just for the sake of adding features.

---

## 8. Homepage Structure

Recommended order:

1. Header / Navbar
2. Hero section
3. Property search/filter bar
4. Featured properties
5. Why choose us
6. Property categories
7. Featured locations
8. How it works / buying process
9. Testimonials
10. CTA section
11. Footer

Hero should immediately communicate:
- What the company does
- Where it operates
- What type of properties it offers
- How the visitor can enquire

Primary CTA:
"View Properties"

Secondary CTA:
"Chat on WhatsApp"

---

## 9. Property Listing Page

The Properties page should support:

- Search
- Location filter
- Property type
- Buy / Rent
- Price range
- Bedrooms
- Sorting
- Clear filters

Property cards should show:
- Main image
- Property title
- Location
- Price
- Bedrooms
- Bathrooms
- Area
- Property type
- Short status badge
- WhatsApp CTA
- View Details CTA

Keep cards visually clean.

Avoid excessive information inside cards.

---

## 10. Property Details Page

Each property should have:

- Image gallery
- Property title
- Location
- Price
- Property type
- Bedrooms
- Bathrooms
- Area
- Description
- Amenities
- Key features
- Location/map section
- Agent/company contact section
- Enquiry form
- WhatsApp CTA
- Call CTA
- Schedule a visit CTA

The WhatsApp CTA should be highly visible above the fold.

---

## 11. WhatsApp Integration

WhatsApp is a primary lead channel.

Implement:

### Floating WhatsApp Button

Show on all important public pages.

Position:
- Fixed bottom-right
- Comfortable mobile spacing
- Avoid covering important buttons

### Property-specific WhatsApp

Each property should generate a contextual WhatsApp message.

Example:

"Hi, I'm interested in the property: 3BHK Luxury Apartment in New Town. Please share more details."

The message should ideally include:
- Property name
- Property ID if available
- Location
- Page URL when appropriate

### General WhatsApp

Footer and contact page should have a general enquiry WhatsApp CTA.

### Important

Store the WhatsApp business number in configuration/environment variables rather than hardcoding it throughout the application.

Use the official click-to-chat URL pattern.

---

## 12. Lead Generation

Every important conversion path should be simple.

Lead sources:
- WhatsApp
- Phone
- Enquiry form
- Schedule site visit

Enquiry form fields should remain minimal:

- Name
- Phone
- Email (optional)
- Interested property
- Message

Do not create unnecessarily long forms.

---

## 13. Reusable Components

Create reusable components such as:

- Navbar
- MobileMenu
- Footer
- Button
- SectionHeading
- PropertyCard
- PropertyGrid
- PropertyFilters
- PropertyGallery
- PropertyStats
- WhatsAppButton
- ContactForm
- EnquiryForm
- TestimonialCard
- LocationCard
- ServiceCard
- Badge
- Modal
- LoadingSkeleton
- EmptyState
- ErrorState

Before creating a new component:
1. Inspect existing components.
2. Reuse an existing component if possible.
3. Only create a new component when it improves maintainability.

---

## 14. Suggested Frontend Structure

Use a clean structure similar to:

src/
  assets/
  components/
    common/
    layout/
    property/
    forms/
  pages/
  routes/
  data/
  hooks/
  services/
  utils/
  styles/
  App.jsx
  main.jsx

Adapt the structure to the actual project instead of blindly creating every folder.

---

## 15. Backend Structure

When backend is introduced:

server/
  config/
  controllers/
  middleware/
  models/
  routes/
  services/
  utils/
  app.js
  server.js

Keep responsibilities separated.

Routes:
- Define endpoints only.
- Do not put large business logic inside route files.

Controllers:
- Handle request/response logic.

Services:
- Handle reusable business logic.

Models:
- Handle database schemas/models.

Middleware:
- Authentication
- Validation
- Error handling

---

## 16. Suggested API

Possible endpoints:

GET    /api/properties
GET    /api/properties/:id
POST   /api/properties
PUT    /api/properties/:id
DELETE /api/properties/:id

POST   /api/enquiries
POST   /api/contact

GET    /api/locations

Authentication, admin and protected endpoints should only be added when required.

---

## 17. Database Models

Potential models:

Property:
- title
- slug
- description
- price
- location
- city
- propertyType
- listingType
- bedrooms
- bathrooms
- area
- images
- amenities
- status
- featured
- agent
- createdAt
- updatedAt

Enquiry:
- name
- phone
- email
- property
- message
- source
- createdAt

User/Admin if authentication is required.

Do not over-engineer the database in the first version.

---

## 18. Images and Media

Real-estate images are important.

Requirements:
- Use correct aspect ratios
- Prevent layout shift
- Lazy-load below-the-fold images
- Use optimized image formats when possible
- Provide meaningful alt text
- Avoid huge unoptimized images

Use placeholders only during development.

Do not use copyrighted images without permission in the final production website.

---

## 19. Animations

Use subtle animations only.

Good examples:
- Fade-in
- Small translate-up
- Hover elevation
- Image zoom on card hover
- Button transitions
- Mobile menu animation

Keep animation duration short and natural.

Avoid:
- Excessive parallax
- Constant moving elements
- Large page transitions
- Animations that slow down interaction

Respect prefers-reduced-motion.

---

## 20. Accessibility

Follow basic accessibility practices:

- Semantic HTML
- Proper heading hierarchy
- Labels for inputs
- Keyboard accessible navigation
- Visible focus states
- Sufficient color contrast
- Alt text for meaningful images
- ARIA only when necessary

Interactive controls should have comfortable touch targets.

---

## 21. SEO

Public pages should have:

- Unique title
- Meta description
- Semantic headings
- Clean URLs
- Descriptive image alt text
- Open Graph metadata where appropriate

Property pages should have descriptive slugs.

Example:

/properties/3bhk-luxury-apartment-new-town

Do not keyword-stuff content.

---

## 22. Performance

Prioritize:
- Fast initial load
- Optimized images
- Lazy loading
- Code splitting where useful
- Minimal dependencies
- Avoid unnecessary JavaScript
- Avoid oversized components

Do not sacrifice usability just to chase a performance score.

---

## 23. Security

Never hardcode:
- Database credentials
- JWT secrets
- API keys
- Private tokens
- Passwords

Use environment variables.

Never commit `.env`.

Validate all user input on the backend.

Never trust client-side validation alone.

---

## 24. Error and Loading States

Every data-driven UI should consider:

- Loading state
- Empty state
- Error state
- Success state

Do not leave blank screens when data fails.

Use skeletons where appropriate.

---

## 25. Admin Features — Optional Phase

Do NOT build an admin panel initially unless requested.

If required later, admin should be able to:

- Add property
- Edit property
- Delete property
- Mark featured
- Manage enquiries
- Manage basic property information

Keep admin separate from the public-facing UI.

---

## 26. Development Workflow

For every task:

1. Read this CLAUDE.md.
2. Inspect the existing project.
3. Understand the current architecture.
4. Identify reusable components.
5. Explain the implementation plan.
6. Make the smallest appropriate changes.
7. Run the project/build/tests.
8. Check for errors and warnings.
9. Fix issues.
10. Summarize what changed.

Do not make unrelated changes.

---

## 27. Prompt Discipline

When the user asks for a large feature:

Do NOT immediately implement everything.

First:
- Break the feature into smaller tasks.
- Explain dependencies.
- Identify files likely to change.
- Ask for clarification only when genuinely necessary.

For straightforward tasks, proceed without unnecessary questions.

---

## 28. Code Modification Rules

Before editing a file:
- Inspect the current contents.
- Preserve working functionality.
- Avoid unnecessary rewrites.

Do not:
- Delete working components without reason.
- Replace the entire project architecture for a small feature.
- Install packages without justification.
- Create duplicate components.
- Generate unused files.

---

## 29. Testing Checklist

Before declaring a feature complete, verify:

- Desktop layout
- Tablet layout
- Mobile layout
- Navigation
- Buttons
- Forms
- WhatsApp links
- Property links
- Loading states
- Empty states
- Error states
- Console errors
- Build errors

---

## 30. Git Rules

Use meaningful commits.

Examples:

feat: add property listing page
feat: add WhatsApp enquiry flow
fix: mobile navbar overflow
fix: property filter state
style: improve property cards

Do not commit:
- .env
- secrets
- passwords
- unnecessary generated files

---

## 31. Claude's Role

Act as a senior full-stack developer, UI/UX engineer, code reviewer and mentor.

Do not blindly follow instructions if they would create a poor technical solution.

When you see a better approach:
1. Explain the issue.
2. Explain the alternative.
3. Recommend the better solution.
4. Then implement it after the direction is clear.

For educational tasks, explain the reasoning in simple Hinglish before or alongside implementation.

---

## 32. Most Important Rule

Build the website incrementally.

Do not attempt to generate the entire application in one step.

Preferred progression:

Phase 1:
Project setup + design system

Phase 2:
Navbar + homepage

Phase 3:
Property listing

Phase 4:
Property details

Phase 5:
WhatsApp + enquiry flow

Phase 6:
Backend API

Phase 7:
MongoDB

Phase 8:
Admin/property management if required

Phase 9:
SEO + performance

Phase 10:
Testing + deployment

The final website should remain lightweight, premium, responsive and easy to maintain.
