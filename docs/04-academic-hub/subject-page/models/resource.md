# Resource Model Specification

## Overview

A Resource is the smallest academic unit inside the Academic Hub.

Every lecture, note, video, reference, document, or external link is represented as a Resource.

Resources are always created inside a Section.

---

# Resource Providers

Resources support two provider types.

## 1. Uploaded File

Files stored by the platform.

Examples:

* PDF
* PPTX
* DOCX
* XLSX
* Images
* Videos
* Audio
* ZIP Archives

---

## 2. External Link

Resources hosted outside the platform.

Examples:

* YouTube
* Google Drive
* Dropbox
* OneDrive
* Medical Websites
* Journal Articles
* Cloud Storage

---

# Smart Provider Detection

Whenever possible, the system should automatically detect the provider.

Example:

A YouTube URL should automatically become a YouTube Resource.

A Google Drive URL should automatically become a Google Drive Resource.

The administrator should not be required to manually select the provider when it can be identified automatically.

---

# Resource Information

Every Resource should support the following fields.

Required:

* Title
* Provider
* Resource Location (File or URL)

Optional:

* Description
* Author / Lecturer
* Tags
* Thumbnail
* Display Order
* Visibility
* Featured Status

System Generated:

* Resource ID
* Created At
* Updated At
* Added By
* View Count
* Download Count
* Archive Status

---

# Smart Metadata

Whenever technically possible, the platform should automatically extract metadata.

Examples:

YouTube

* Video Title
* Thumbnail
* Channel Name

Uploaded PDF

* File Name
* File Size

Video File

* Duration
* Resolution

Image

* Dimensions

The administrator should only edit information when necessary.

---

# Featured Resources

Administrators may optionally mark a Resource as Featured.

Featured Resources may be highlighted at the top of a Section.

This feature is optional and may be introduced in a future version.

---

# Visibility

Resources support three visibility states.

Visible

Available to students.

Hidden

Visible only to administrators.

Archived

Hidden from students while preserving all associated data.

---

# Design Principles

The Resource Model follows these principles:

* Provider-Based Design
* Smart Detection
* Minimal Manual Input
* Rich Metadata
* Future Compatibility
* Dynamic Management
* Reusable Architecture

These principles define the official Resource model used throughout the Academic Hub.
