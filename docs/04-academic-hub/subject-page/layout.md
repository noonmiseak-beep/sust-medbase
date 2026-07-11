# Subject Page Layout

# Overview

Every academic subject within SUST MedBase uses the same page layout.

The layout should never change between subjects.

Only the displayed data changes.

Maintaining one consistent layout improves usability, simplifies development, and makes future maintenance significantly easier.

---

# Layout Philosophy

The Subject Page should prioritize content over decoration.

Students visit this page to study.

Therefore, the interface should be:

* Clean
* Fast
* Minimal
* Organized

The page should avoid unnecessary visual distractions.

---

# Page Structure

The Subject Page is divided into four primary areas.

1. Subject Header

2. Subject Search

3. Main Navigation Tabs

4. Content Area

Each area has a single responsibility.

---

# Subject Header

The page begins with a simple title.

Example:

Cardiovascular System

The title should:

* Be bold.
* Be clearly visible.
* Use the standard page typography.
* Avoid oversized hero sections.

The subject name is the primary visual focus.

---

# Subject Search

A small search box appears directly below the subject title.

Purpose:

Allow students to quickly search resources inside the current subject.

The search should support:

* Lecture Name
* Doctor Name
* Book Name
* Reference Name
* Video Name
* Channel Name

The search should never search outside the current subject.

---

# Main Navigation Tabs

Below the search bar, the page displays the Main Tabs.

Examples:

* Lectures
* Notes
* Past Papers
* References
* Videos

Future Main Tabs should be added dynamically.

The page should never assume a fixed number of tabs.

---

# Content Area

The Content Area occupies the largest portion of the page.

Its purpose is to display the selected Main Tab.

Only one Main Tab is visible at a time.

Changing tabs should update the content without leaving the Subject Page.

---

# Dynamic Content

All content displayed inside the Subject Page should be loaded dynamically.

Examples include:

* Main Tabs
* Sections
* Resources

The frontend should never contain academic content directly.

---

# Empty States

If a Main Tab contains no resources, the interface should display a friendly placeholder.

Example:

"No resources have been added yet."

This prevents empty pages and improves user experience.

---

# Responsive Design

The Subject Page should function correctly across:

* Desktop
* Tablet
* Mobile

The layout should adapt without changing its structure.

Only spacing and positioning should change.

---

# Consistency

Every academic subject should appear identical in layout.

Students should never need to learn a different interface when switching subjects.

Consistency is considered a core design principle.

---

# Future Expansion

The layout should allow future components such as:

* AI Assistant
* Related Subjects
* Study Progress
* Flashcards
* Interactive Quizzes

These additions should integrate naturally without redesigning the page.

---

# Layout Principles

The Subject Page should always follow these rules:

* One layout for all subjects.
* Clean interface.
* Minimal design.
* Content-first philosophy.
* Dynamic components.
* Responsive design.
* Easy navigation.
* Scalable architecture.

These principles define the official layout of every Subject Page in SUST MedBase.
