# Subject Page Tabs Architecture

# Overview

The Subject Page is built around a flexible tab-based content management system.

Rather than hardcoding academic categories into the application, every category should be created and managed dynamically through the Admin Dashboard.

This allows the Academic Hub to grow over time without requiring code changes.

---

# Content Hierarchy

Academic content follows a three-level hierarchy.

```
Subject

↓

Main Tab

↓

Section

↓

Resource
```

Every level has a specific responsibility.

---

# Subject

A Subject represents one academic course.

Examples:

* Anatomy
* Physiology
* Pharmacology
* Cardiovascular System
* Surgery

Every subject owns its own independent content structure.

---

# Main Tabs

Main Tabs divide the content into major academic categories.

Typical examples include:

* Lectures
* Notes & Summaries
* Past Papers
* Recommended References
* Videos & Channels

These examples are recommendations only.

The system must never assume these are fixed.

Administrators must be able to:

* Create Main Tabs
* Rename Main Tabs
* Reorder Main Tabs
* Archive Main Tabs
* Restore Archived Tabs

The application must support an unlimited number of Main Tabs.

---

# Sections

Each Main Tab may contain one or more Sections.

A Section groups related resources together.

Examples:

Videos

* Ninja Nerd
* Osmosis
* Armando Hasudungan
* Dr. Ahmed

Past Papers

* SUST
* University of Khartoum
* Gezira University

References

* Robbins
* Davidson
* Harrison

Lectures

* Semester 1
* Semester 2
* Practical Sessions

Sections are completely dynamic.

Administrators may create any number of Sections.

Sections should also support:

* Rename
* Reorder
* Archive
* Restore

No predefined section names should exist inside the application.

---

# Resources

Resources are stored inside Sections.

Examples:

Lecture PDF

Video Link

Reference Book

Past Paper

Presentation

Image

ZIP Archive

Every Resource belongs to one Section.

Resources never belong directly to a Main Tab.

---

# Dynamic Creation

Administrators should be able to create the following without developer assistance:

* Main Tabs
* Sections
* Resources

This functionality is a core requirement of the Academic Hub.

---

# Ordering

Every level supports manual ordering.

Main Tabs

↓

Sections

↓

Resources

The displayed order should always follow the administrator's chosen arrangement.

Automatic alphabetical sorting should not be enforced.

---

# Numbering

Resources displayed inside a Section should be numbered automatically.

Example:

```
1. Lecture One

2. Lecture Two

3. Lecture Three
```

Administrators should never manually type numbers.

Changing the order automatically updates the numbering.

---

# Empty Sections

If a Section contains no Resources, the page should display an informative placeholder.

Example:

"No resources available."

This keeps the interface clean while allowing administrators to prepare future Sections.

---

# Unlimited Expansion

The architecture should support:

Unlimited Main Tabs

Unlimited Sections

Unlimited Resources

There should never be artificial limits imposed by the interface.

---

# Future Compatibility

The tab system should support future academic content such as:

* Flashcards
* Clinical Guidelines
* Interactive Cases
* AI Notes
* Assignments
* Laboratory Materials
* Practical Sessions

No redesign should be required.

---

# Design Principles

The tab system follows these principles:

* Fully Dynamic
* Administrator Managed
* Unlimited Growth
* No Hardcoded Categories
* Automatic Numbering
* Manual Ordering
* Reusable Components
* Future-Proof Architecture

These principles define the official content organization model of every Subject Page.
