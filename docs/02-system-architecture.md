# SUST MedBase – System Architecture

# Overview

SUST MedBase is built using a modular architecture.

Each major section of the platform is treated as an independent module with its own responsibilities while remaining connected to the rest of the system.

This approach makes the platform easier to maintain, expand, and scale over time.

---

# Core Modules

The platform consists of the following primary modules:

```
SUST MedBase

├── Landing & Portal
│
├── Academic Hub
│
├── Community
│
├── Study Hub (Future)
│
├── Announcements
│
└── Admin Dashboard
```

Each module should be developed independently while sharing the same design system and backend.

---

# Landing & Portal

Purpose:

Provide the main entry point to the platform.

Responsibilities:

* Display the landing page.
* Verify the Student Access Code.
* Navigate students to different sections.
* Present the three main platform cards.

Portal Cards:

* Academic Hub
* Community
* Study Hub (Coming Soon / Future)

The portal acts only as a navigation layer and does not contain academic content.

---

# Academic Hub

Purpose:

Serve as the official academic library for SUST medical students.

Responsibilities:

* Organize study years.
* Organize basic sciences.
* Organize clinical subjects.
* Display subject resources.
* Provide search functionality.
* Support file uploads and external links.
* Prevent duplicated subject pages.

The Academic Hub is considered the largest module in the system.

---

# Community

Purpose:

Provide an official communication space between student associations and students.

Responsibilities:

* Official announcements.
* Student association posts.
* Committee updates.
* Events.
* Student comments.
* Likes and dislikes.

Students interact through comments only.

Official posts are published only by authorized administrators.

---

# Study Hub (Future)

Purpose:

Support collaborative studying.

Planned Features:

* Public study rooms.
* Private study rooms.
* Voice sessions.
* Video sessions.
* Session timer.
* Join by invitation or public listing.

Study Hub is intentionally separated from Academic Hub to keep responsibilities clear.

---

# Announcements

Announcements are shared across the platform.

They may appear in:

* Community Feed
* Homepage
* Subject Pages (when relevant)

Announcements are managed only by administrators.

---

# Admin Dashboard

Purpose:

Manage all platform content without modifying source code.

The dashboard should allow administrators to manage:

* Subjects
* Resources
* Tabs
* Sub Tabs
* Community
* Associations
* Committees
* Events
* Announcements
* Access Codes

Future administrative tools should also be added through the dashboard.

---

# Module Relationships

```
Landing Portal
        │
        ▼
Academic Hub
        │
        ├──────────────┐
        │              │
        ▼              ▼
Resources        Related Community

Community
        │
        ▼
Announcements

Study Hub
```

Modules should communicate with each other without becoming tightly coupled.

Each module should remain independently maintainable.

---

# Navigation Philosophy

Students should never feel lost while navigating.

Every page should provide a clear navigation path.

Example:

```
Academic Hub

↓

Year 4

↓

Cardiovascular System

↓

Videos

↓

Dr. Ahmed Playlist
```

Navigation depth should remain as short as possible.

---

# Reusable Architecture

The platform must avoid creating multiple page designs for similar content.

Instead:

* One Subject Template
* One Resource Template
* One Community Post Template

Every entity should reuse the same UI components.

---

# Dynamic Architecture

The system should not depend on hardcoded values.

Administrators must be able to create and manage:

* New subjects
* New tabs
* New sub tabs
* New resource categories
* New committees
* New associations

without requiring developer intervention.

---

# Separation of Responsibilities

Each module should have a clear responsibility.

Academic Hub

* Academic content only.

Community

* Communication only.

Study Hub

* Collaboration only.

Admin Dashboard

* Management only.

No module should contain responsibilities belonging to another module.

---

# Future Scalability

The architecture is intentionally designed to support future expansion.

Examples include:

* Student accounts
* AI-powered search
* Notification system
* Mobile application
* Offline mode
* Additional colleges
* Additional universities

Future expansion should extend the existing architecture rather than replacing it.

---

# Architecture Principles

The architecture of SUST MedBase follows these principles:

* Modular Design
* Separation of Concerns
* Reusable Components
* Dynamic Content Management
* Single Source of Truth
* Future-Proof Design
* Clean Navigation
* Scalable Data Structure

These principles should guide every future development decision.
