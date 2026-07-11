# Academic Hub Architecture

## Overview

The Academic Hub is designed as a hierarchical and dynamic academic content management system.

Its primary goal is to organize academic resources in a way that is intuitive for students while remaining easy for administrators to manage.

The architecture separates navigation from content.

Navigation helps students reach information.

Content exists only once.

---

# Architecture Philosophy

The Academic Hub follows five architectural principles.

## 1. Single Source of Truth

Every academic subject must exist only once.

The system must never create duplicate subject pages.

Multiple navigation paths may point to the same subject page.

Example:

Study Years

→ Year 4

→ Cardiovascular System

or

Clinical Subjects

→ Cardiovascular System

Both routes must open the exact same Subject Page.

---

## 2. Navigation is Independent from Content

Study Years

Basic Sciences

Clinical Subjects

are navigation methods only.

They are not separate copies of academic content.

Changing a subject should automatically update every location where it appears.

---

## 3. Dynamic Structure

Nothing inside the Academic Hub should rely on hardcoded values.

Administrators should be able to create, edit, reorder, archive, and delete (soft delete) academic structures through the dashboard.

Examples include:

* Subjects
* Main Tabs
* Sub Tabs
* Resource Categories

without requiring source code modifications.

---

## 4. Reusable Templates

All academic subjects use the same page template.

The only thing that changes is the data displayed.

This guarantees:

* Consistent user experience
* Faster development
* Easier maintenance

---

## 5. Unlimited Growth

The Academic Hub should support unlimited expansion.

Examples:

* New subjects
* New categories
* New tabs
* New resource types

Adding new academic content must never require redesigning the architecture.

---

# Academic Navigation

Students can reach the same subject using different navigation paths.

Current navigation methods:

## Study Years

Year 1

Year 2

Year 3

Year 4

Year 5

Year 6

---

Each year contains:

* Semesters
* Required subjects
* Year-specific academic content

---

## Basic Sciences

This section contains foundational medical sciences.

Examples:

* Anatomy
* Physiology
* Biochemistry
* Pathology
* Pharmacology
* Microbiology

---

## Clinical Subjects

This section organizes subjects by specialty.

Examples:

* Cardiovascular
* Respiratory
* Neurology
* Gastroenterology
* Surgery

---

Future navigation methods may also include:

* Integrated Modules
* Organ Systems
* Learning Tracks

These additions should not affect existing architecture.

---

# Subject Relationships

Subjects may belong to multiple navigation groups.

Example:

Cardiovascular System

belongs to:

* Year 4
* Semester 7
* Clinical Subjects

Only one Subject Page exists.

---

# Resource Relationships

Every resource belongs to one subject.

Examples:

Lecture

Video

Reference

Past Paper

Note

OSCE Material

Resources are never stored directly under Study Years.

Instead:

Study Year

↓

Subject

↓

Resources

This keeps the structure normalized and prevents duplication.

---

# Resource Sources

Resources support two source types.

## Uploaded File

Examples:

PDF

PowerPoint

Word

Image

ZIP

Video

---

## External Resource

Examples:

YouTube

Google Drive

Medical Websites

Cloud Storage

Both source types should behave identically from the student's perspective.

---

# Dynamic Academic Categories

The Academic Hub should not assume a fixed number of categories.

Future categories such as:

* Flashcards
* Clinical Guidelines
* AI Resources
* Interactive Cases

should be supported without architectural changes.

---

# Search Integration

Search is a core architectural component.

Students should be able to search:

* Subject Name
* Lecture Name
* Doctor Name
* Resource Name
* Book Name
* Video Name
* Channel Name

Search should work independently from navigation.

Students should not need to know where a resource is located.

---

# Administrative Independence

Administrators should manage the Academic Hub entirely through the Admin Dashboard.

Tasks include:

* Creating Subjects
* Editing Subjects
* Managing Tabs
* Managing Sub Tabs
* Uploading Resources
* Managing External Links
* Reordering Content
* Archiving Content

No developer should be required for routine academic updates.

---

# Scalability Requirements

The architecture must support future features including:

* AI Search
* Favorites
* Resource Ratings
* Download Statistics
* Recently Added Resources
* Resource Recommendations
* Student Progress Tracking

These features should extend the existing structure rather than replacing it.

---

# Architectural Rules

The Academic Hub must always follow these rules:

* One Subject = One Subject Page.
* No duplicated academic content.
* Navigation and content are separate concepts.
* Everything should be dynamic.
* Every page should use reusable templates.
* Every resource belongs to one subject.
* Search should work across all academic content.
* Administrators should manage content without modifying source code.

These rules define the architecture of the Academic Hub and should be preserved throughout the lifetime of the project.
