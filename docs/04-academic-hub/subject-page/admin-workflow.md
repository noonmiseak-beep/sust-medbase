# Subject Page Administration Workflow

# Overview

The Subject Page is designed to function as a Content Management System (CMS).

Administrators should be able to manage every aspect of the page through the Admin Dashboard without modifying the application's source code.

The system should prioritize simplicity, efficiency, and scalability.

---

# Administration Philosophy

The administrator should focus on academic content rather than technical details.

Routine tasks such as creating subjects, organizing resources, or updating materials should be completed through an intuitive interface.

No coding knowledge should ever be required.

---

# Subject Management

Academic Administrators should be able to:

* Create Subjects
* Edit Subject Information
* Archive Subjects
* Restore Archived Subjects

Deleting subjects permanently should be avoided.

---

# Main Tab Management

Administrators should be able to:

* Create Main Tabs
* Rename Main Tabs
* Change Display Order
* Hide Tabs
* Archive Tabs
* Restore Archived Tabs

There should be no limit to the number of Main Tabs.

---

# Section Management

Within each Main Tab, administrators should be able to:

* Create Sections
* Rename Sections
* Add Descriptions
* Upload an Optional Cover Image or Icon
* Change Display Order
* Hide Sections
* Archive Sections
* Restore Archived Sections

Sections should automatically display the number of Resources they contain.

---

# Resource Management

Administrators should be able to:

* Create Resources
* Edit Resources
* Move Resources between Sections
* Reorder Resources
* Hide Resources
* Archive Resources
* Restore Archived Resources
* Mark Resources as Featured

Every Resource should support both uploaded files and external links.

---

# Smart Resource Creation

When creating a Resource, the administrator chooses one of two methods:

1. Upload File

2. External Link

Whenever possible, the platform should automatically detect:

* Provider
* File Type
* Resource Metadata

to minimize manual input.

---

# Attachments

Each Resource may contain multiple Attachments.

Example:

Lecture 03

* Lecture PDF
* PowerPoint Slides
* Recorded Video
* Summary Notes
* Practice Questions

Attachments should inherit the Resource's visibility unless configured otherwise.

---

# Search Management

Administrators should be able to search:

* Subjects
* Main Tabs
* Sections
* Resources
* Hidden Content
* Archived Content

This search is separate from the student-facing search system.

---

# Visibility Management

Every entity supports visibility controls.

Visible

Available to students.

Hidden

Visible only to administrators.

Archived

Removed from student view while preserving all associated data.

---

# Ordering

Administrators should control the display order of:

* Main Tabs
* Sections
* Resources
* Attachments

The system should never automatically reorder content unless requested.

---

# Bulk Operations

The system should support bulk actions.

Examples:

* Archive multiple Resources
* Restore multiple Resources
* Move multiple Resources
* Delete multiple Attachments
* Change visibility for multiple items

Bulk operations become increasingly important as the platform grows.

---

# Activity Logging

Every administrative action should be recorded.

Examples:

* Subject Created
* Resource Updated
* Section Archived
* Attachment Added
* Main Tab Reordered

Each log entry should include:

* Administrator
* Action
* Date
* Time

---

# Error Prevention

The interface should reduce accidental mistakes.

Examples:

* Confirmation before archiving
* Warning before permanent deletion (if enabled in future)
* Undo option where technically possible
* Validation before publishing incomplete content

---

# Future Features

The administration workflow should support future capabilities such as:

* Draft Mode
* Scheduled Publishing
* Content Approval Workflow
* Version History
* Duplicate Resource
* Import / Export
* AI-assisted Metadata Generation

These features should integrate without requiring structural changes.

---

# Workflow Principles

The administration workflow follows these principles:

* No Code Required
* Administrator Friendly
* Dynamic Content Management
* Minimal Manual Input
* Safe Content Editing
* Full Audit Trail
* Scalable Architecture

These principles define the official workflow for managing Subject Pages within SUST MedBase.
