# Resource Display System

# Overview

Resources are the smallest content unit inside the Academic Hub.

Every lecture, note, reference, video, or external link is considered a Resource.

Resources are always displayed inside a Section, which belongs to a Main Tab.

---

# Display Philosophy

The Resource Display System is designed to provide a consistent experience regardless of resource type.

Students should immediately recognize how to interact with any resource without learning different interfaces.

The design should remain clean, minimal, and easy to scan.

---

# Resource Hierarchy

```text
Subject

↓

Main Tab

↓

Section

↓

Resource
```

Every Resource belongs to exactly one Section.

---

# Supported Resource Types

The system should support multiple resource types.

Examples include:

* PDF Document
* Microsoft Word Document
* PowerPoint Presentation
* Image
* ZIP Archive
* Video File
* Audio File
* YouTube Video
* Google Drive Link
* External Website
* Medical Journal
* Research Paper
* Playlist

Additional resource types may be added in future versions.

---

# Resource Card

Every Resource is displayed using the same card layout.

Each Resource Card may contain:

* Resource Title
* Optional Description
* Resource Type
* Resource Icon
* File Size (if applicable)
* External Source Indicator
* Date Added (optional)
* Last Updated (optional)

The layout should remain identical for all resource types.

---

# Resource Actions

Students may interact with resources using one or more actions.

Depending on the resource type, available actions include:

* Open
* View
* Download
* Watch
* Listen
* Visit External Link
* Copy Link
* Share (Future)

Unavailable actions should be hidden automatically.

---

# Uploaded Resources

Uploaded resources are stored by the platform.

Examples:

* PDF
* PPTX
* DOCX
* Images
* Videos
* ZIP Files

Students should be able to access them directly without leaving the platform whenever possible.

---

# External Resources

External resources are links managed by administrators.

Examples:

* YouTube
* Google Drive
* Dropbox
* Medical Websites
* Online References

The platform should clearly indicate that the student is opening an external destination.

---

# Embedded Content

When technically possible, resources should be viewed inside the platform.

Examples:

* PDF Viewer
* Video Player
* Image Viewer

This provides a smoother learning experience.

If embedding is not supported, the resource should open externally.

---

# Resource Status

Every Resource supports the following states.

Visible

Displayed to students.

Hidden

Visible only to administrators.

Archived

Removed from student view but preserved in the database.

---

# Resource Metadata

Every Resource should maintain internal metadata.

Examples:

* Resource Title
* Description
* Resource Type
* File or Link
* Added By
* Date Added
* Last Updated
* Visibility Status
* Archive Status
* Download Count
* View Count

Metadata supports administration and future analytics.

---

# Automatic Numbering

Resources inside a Section should be numbered automatically.

Example:

1. Lecture 1

2. Lecture 2

3. Lecture 3

Numbers should update automatically whenever the order changes.

Administrators should never manually enter numbering.

---

# Ordering

Administrators should be able to reorder resources manually.

The displayed order should always match the administrator's chosen arrangement.

Alphabetical sorting should not be enforced automatically.

---

# Empty Resources

If a Section contains no resources, a placeholder message should be displayed.

Example:

"No resources available yet."

This keeps the interface informative while content is being prepared.

---

# Future Features

The Resource Display System should support future enhancements including:

* Favorites
* Recently Viewed
* Recently Added
* Resource Ratings
* Student Bookmarks
* Download History
* AI-generated Summaries
* Related Resources

These features should integrate without redesigning the existing system.

---

# Design Principles

The Resource Display System follows these principles:

* Unified Design
* Dynamic Content
* Administrator Managed
* Automatic Numbering
* Manual Ordering
* Multiple Resource Types
* Embedded Viewing When Possible
* Future-Proof Architecture

These principles define how every academic resource should be presented throughout the Academic Hub.
