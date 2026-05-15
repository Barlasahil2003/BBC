# Bajrang Boys Club – Official Website

## Overview

Bajrang Boys Club is an interactive youth committee website designed to represent the club’s activities, leadership team, events, gallery, announcements, and enquiry system. The platform focuses mainly on Ganesh Chaturthi celebrations and community activities while maintaining a modern, premium user interface.

The website acts as a digital platform where members and visitors can:

- Explore club activities
- View committee leadership
- Browse event galleries
- Access cultural and devotional event information
- View announcements
- Contact committee members
- Submit enquiries

The project combines frontend web development with cloud database integration using Firebase.

---

## Project Objective

The objective of this project is to create a professional online presence for a youth committee where users can interact with activities and committee information while administrators can receive and manage enquiries.

The website aims to:

- Promote community engagement
- Showcase club achievements
- Provide event information
- Increase accessibility to committee members
- Digitize enquiries and announcements

---

## Features

### Home Page
- Hero section with modern UI
- Smooth navigation bar
- Responsive mobile menu
- Animated design elements

### Leadership Section
- Committee heads with images
- Name and designation display
- Scroll-triggered popup animations
- Role badges:
  - President
  - Secretary
  - Cashier
  - Members

### Members Section
- Popup member directory
- Member photos
- Contact numbers
- Search functionality
- Suggestion dropdown
- Role filters
- WhatsApp and direct call support
- Scrollable member cards

### Activities Section

#### Sports
Displays sports activities and tournaments.

#### Culturals
Contains:
- Dance Competition
- Drama
- Music Night

Each activity opens dedicated event pages.

#### Puja & Devotion
Contains:
- Ganesh Chaturthi
- Bhajan Night
- Visarjan

Dedicated pages for devotional events.

---

## Announcement System

Dynamic announcement cards allow users to:

- View latest announcements
- Click announcements
- Navigate directly to related event pages

Example:

Ganesh Chaturthi Announcement  
↓  
Opens Ganesh Event Page

---

## Gallery System

### Home Gallery Highlights
- Displays selected featured images

### Full Gallery
Includes:

- Search functionality
- Image preview popup
- Full-screen viewing
- Download option
- Responsive layout

---

## Enquiry System

The enquiry system allows users to submit:

- Name
- Phone Number
- Address
- Enquiry Type
- Message

Enquiry Types:
- Event Information
- Sponsorship
- Membership
- General Enquiry

Submitted data is stored using Firebase Firestore.

---

## Firebase Integration

Firebase Firestore is integrated to store enquiry details in real time.

Stored fields:

- Name
- Phone
- Address
- Enquiry Type
- Message
- Timestamp

Flow:

User submits enquiry  
↓  
Data stored in Firestore database

---

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript

### Libraries
- Font Awesome
- Google Fonts

### Backend / Cloud
- Firebase Firestore

### Hosting
- GitHub Pages

---

## Project Structure

```plaintext
Bajrang-Boys-Club/
│
├── index.html
├── style.css
├── script.js
├── gallery.html
├── culturals.html
├── sports.html
├── puja.html
├── dance.html
├── drama.html
├── music.html
├── ganesh.html
├── bhajan.html
├── visarjan.html
├── README.md
│
├── images
├── logo.png
├── member photos
└── gallery images