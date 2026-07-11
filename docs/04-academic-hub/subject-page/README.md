# Subject Page Documentation

# Overview

The Subject Page is the most important page inside the Academic Hub.

Every academic subject within SUST MedBase uses the same page template.

Regardless of how a student reaches the subject (Study Years, Basic Sciences, or Clinical Subjects), the same Subject Page should always be displayed.

The Subject Page serves as the central location for all academic resources related to a single subject.

---

# Objectives

The Subject Page is designed to:

* Organize all resources for one subject.
* Keep the interface simple and familiar.
* Make searching resources fast.
* Support unlimited academic content.
* Allow administrators to manage content without developers.
* Prevent duplicated academic pages.

---

# General Principles

The Subject Page follows these principles:

* One subject = One page.
* One page template for every subject.
* Dynamic content only.
* No hardcoded academic data.
* Consistent layout across all subjects.
* Easy navigation.
* Easy administration.
* Future-proof architecture.

---

# Subject Header

Every Subject Page begins with a clean and simple header.

The header contains:

* Subject Name
* Small Search Box

The design should remain minimal.

Large banners or decorative hero sections should not be used.

The academic content should remain the primary focus.

---

# Navigation

Below the header, students navigate using Main Tabs.

Each Main Tab contains its own academic resources.

Some Main Tabs may also contain Sub Tabs depending on the content.

Navigation should remain intuitive regardless of how much content is added in the future.

---

# Search

Each Subject Page contains an independent search system.

The search only searches resources belonging to the current subject.

Students should be able to search by:

* Lecture Name
* Doctor Name
* Book Name
* Reference Name
* Video Name
* Channel Name
* Resource Title

The search should never display results from other subjects.

---

# Resources

Every academic resource inside the Subject Page belongs to one of the Main Tabs.

Resources may include:

* Lectures
* Notes
* Past Papers
* References
* Videos
* Future Categories

The resource system is documented separately.

---

# Administrator Management

Administrators should never edit source code to update Subject Pages.

Everything should be manageable from the Admin Dashboard.

Examples include:

* Creating Tabs
* Creating Sub Tabs
* Uploading Files
* Adding External Links
* Editing Titles
* Reordering Content

---

# Reusability

The Subject Page should be implemented as a reusable template.

Creating a new academic subject should only require creating new data.

No additional page design or frontend development should be necessary.

---

# Scalability

The Subject Page should support future additions including:

* AI-generated summaries
* Flashcards
* Interactive quizzes
* Resource ratings
* Related discussions
* Study statistics

These additions should integrate into the existing architecture without redesigning the page.

---

# Documentation Structure

This folder contains:

* layout.md
* tabs.md
* resources-display.md
* search.md
* admin-workflow.md

Each document explains one component of the Subject Page.

Together they define the complete blueprint of the Academic Subject Page.
