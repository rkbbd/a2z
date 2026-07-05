# Modern Minimalist eCommerce UI Redesign Specification

Version: 2.0
Goal: Modernize the existing HTML/CSS design while preserving **100% of the current functionality**.

---

# Core Rule

## DO NOT CHANGE

The following must remain exactly as they are:

- Google Sheets Integration
- Apps Script API
- apiGet()
- apiPost()
- Product IDs
- Cart Logic
- Checkout Logic
- Order Submission
- Admin Authentication
- Event Listeners
- Function Names
- JavaScript Business Logic
- HTML IDs referenced by JavaScript
- Data Structure
- Google Sheet Column Structure

Only redesign the **UI**, **CSS**, and safe HTML wrappers.

---

# Design Style

Modern

Minimal

Premium

Apple × Stripe × Linear × Nike

Characteristics

- Clean
- Spacious
- Rounded
- Elegant
- Fast
- Mobile-first
- Glassmorphism
- Soft shadows
- Smooth animations

---

# Color Palette

Background

#F8F9FC

Card

#FFFFFF

Primary

#4F46E5

Primary Hover

#4338CA

Accent

#06B6D4

Success

#22C55E

Danger

#EF4444

Text

#111827

Secondary Text

#6B7280

Border

#E5E7EB

Shadow

rgba(15,23,42,.08)

---

# Typography

Primary Font

Inter Variable

Fallback

Inter, sans-serif

Heading

700

Body

500

Button

600

Price

800

Line Height

1.6

---

# Border Radius

Buttons

18px

Cards

24px

Inputs

16px

Modal

28px

Drawer

28px

---

# Spacing System

Use 8px spacing system.

Examples

8

16

24

32

48

64

---

# Header

Replace current header with

Floating

Glass effect

Blur background

Sticky

Height

72px

Contains

Logo

Search

Cart

Profile

Desktop

Centered navigation

Mobile

Hamburger

Search

Cart

---

# Hero

Modern Hero Section

Large heading

Gradient background

Featured image

CTA button

Trust badges

Example

Good Evening 👋

Discover
Today's Collection

[Shop Now]

Free Delivery

Secure Payment

24/7 Support

---

# Search

Sticky Search Bar

Rounded

Search icon

Instant filtering

Placeholder

Search products...

---

# Categories

Replace chips with

Rounded pills

Animated

Scrollable on mobile

Active state

Primary color

---

# Product Grid

Desktop

4 columns

Tablet

3 columns

Mobile

2 columns

Gap

24px

---

# Product Card

Use modern card design

Rounded

24px

Large image

Wishlist icon

Sale badge

Category

Product name

Rating

Price

Add to Cart button

Hover

Lift animation

Shadow animation

Image zoom

DO NOT change

onclick

Product IDs

Existing JavaScript

---

# Product Details

Modern modal

Large image gallery

Price

Rating

Description

Stock

Sticky Add to Cart button

Keep existing modal logic

---

# Cart Drawer

Keep current drawer JavaScript

Only redesign UI

Modern spacing

Rounded buttons

Sticky Checkout

Subtotal

Shipping

Total

Coupon placeholder

Glass background

---

# Checkout

Keep existing form IDs

Improve UI only

Floating labels

Better spacing

Rounded inputs

Progress indicator

Success screen redesign

---

# Buttons

Height

56px

Radius

18px

Primary

Gradient

#4F46E5

↓

#6366F1

Hover

Scale

1.02

Transition

200ms

---

# Forms

Rounded

16px

Better padding

Soft borders

Focus state

Primary color outline

---

# Footer

Minimal

Store info

Links

Social icons

Copyright

---

# Mobile Navigation

Bottom Navigation

Home

Search

Wishlist

Cart

Profile

Floating

Glass

Rounded

---

# Animations

Use CSS transitions

Hover lift

Fade

Scale

Smooth drawer

Smooth modal

Image zoom

Skeleton loading

Avoid heavy animations

Respect

prefers-reduced-motion

---

# Shadows

Cards

0 10px 30px rgba(15,23,42,.08)

Hover

0 20px 45px rgba(15,23,42,.12)

---

# Images

Rounded corners

Lazy loading

object-fit: cover

Hover zoom

---

# Loading

Replace spinner with

Skeleton UI

Cards

Images

Text

---

# Empty States

Modern illustrations

Friendly messages

Primary CTA

---

# Responsive

Desktop

1400px max

Tablet

768px

Mobile

390px

Everything should scale smoothly.

---

# Admin Dashboard

Keep all functionality.

Modernize UI only.

Dashboard cards

Orders

Revenue

Products

Visitors

Modern Sidebar

Rounded cards

Better tables

Improved forms

Better buttons

Sticky sidebar

Statistics cards

Charts placeholder

No backend changes.

---

# Performance

Use

loading="lazy"

CSS variables

Modern Grid

Flexbox

Container queries where safe

Optimize paint

Minimize layout shift

---

# Accessibility

Keyboard friendly

Visible focus states

Semantic HTML

ARIA labels where needed

Contrast AA compliant

Touch target

Minimum

44px

---

# Dark Mode

Prepare CSS variables

Light

Dark

Automatic

No JavaScript changes required.

---

# Preserve Existing Functionality

The redesign MUST NOT break

✓ Google Sheets

✓ Apps Script

✓ Product CRUD

✓ Orders

✓ Settings

✓ Cart

✓ Checkout

✓ Authentication

✓ Search Logic

✓ Product Rendering

✓ Modal Logic

✓ Drawer Logic

✓ Event Listeners

✓ Existing IDs

✓ Existing Classes used by JavaScript

✓ Existing Functions

---

# Deliverables

1. Modern UI

2. Better UX

3. Responsive Layout

4. Premium Animations

5. Mobile-first

6. Clean CSS

7. Optimized HTML

8. Zero Functional Regression

---

# Success Criteria

The finished application should look comparable to modern premium eCommerce experiences while retaining all existing functionality.

Design inspiration:

- Apple Store
- Nike
- Stripe
- Linear
- Nothing
- Shopify Horizon
- Vercel
- Framer Commerce

The final result should feel fast, elegant, minimal, and production-ready without requiring any changes to the existing backend or business logic.