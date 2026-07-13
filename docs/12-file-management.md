# 12-file-management.md

# Academic Hub — File Management

## Overview

The File Management system defines how academic resources are uploaded, stored, updated, archived, and removed within the Academic Hub. It ensures that all educational materials remain organized, secure, and easy to maintain throughout their lifecycle.

---

# Objectives

- Standardize file management
- Keep resources organized
- Prevent duplicate uploads
- Maintain file integrity
- Simplify resource updates
- Support future scalability

---

# Supported File Types

## Documents

- PDF
- DOCX
- PPTX
- XLSX
- ZIP

---

## Videos

- MP4
- WEBM

---

## Images

- JPG
- PNG
- WEBP

---

# Upload Process

Every uploaded resource follows the same workflow:

Select Academic Year

↓

Select Semester

↓

Select Subject

↓

Select Category

↓

Upload File

↓

Review Information

↓

Publish Resource

---

# File Information

Each uploaded file stores:

- Resource Title
- Description
- Academic Year
- Semester
- Subject
- Category
- File Name
- File Type
- File Size
- Upload Date
- Last Updated
- Uploaded By
- Version

---

# File Naming Rules

Files should use clear and descriptive names.

Examples:

- Pharmacology - CVS Lecture 01
- Pathology - Renal Summary
- Surgery - Past Paper 2025

Avoid:

- Untitled
- New File
- Final Version
- Document1

---

# File Replacement

Administrators can replace an existing file without creating a new resource.

The system keeps:

- Resource ID
- Resource URL
- Download History
- View History

Only the uploaded file is replaced.

---

# File Version

Every update creates a new version number.

Example:

- Version 1.0
- Version 1.1
- Version 2.0

The latest version is always presented to students.

---

# File Status

Each resource has one status.

Available statuses:

- Draft
- Published
- Archived
- Deleted

---

# Archive Rules

Archived resources:

- Remain stored
- Are hidden from students
- Can be restored by administrators

---

# Delete Rules

Deleted resources:

- Are removed from student access
- Cannot appear in search results
- Are recorded in the activity log

---

# Duplicate Prevention

The system should prevent duplicate resources by checking:

- Resource Title
- Subject
- Category
- File Name

Administrators should receive a warning before publishing a duplicate resource.

---

# File Validation

Before publishing, the system validates:

- Supported file type
- Valid file size
- Required information
- Assigned subject
- Assigned category

Invalid uploads must be rejected.

---

# Storage Management

Each uploaded file records:

- File URL
- File Size
- Storage Location
- Upload Date

The storage system should remain organized and scalable.

---

# Search Support

Administrators can search files by:

- Title
- Subject
- Academic Year
- Semester
- Category
- File Type

---

# Activity Logging

Every file action is recorded.

Examples:

- Upload
- Edit
- Replace
- Archive
- Restore
- Delete

Each log stores:

- Administrator
- Action
- Date
- Time

---

# Security

File management must include:

- Secure uploads
- Permission checks
- Activity logging
- Protected file access

---

# Business Rules

- Every file belongs to one resource.
- Every resource belongs to one subject.
- Unsupported file types are rejected.
- Published resources must contain a valid file.
- Replacing a file does not change the resource URL.
- Archived files remain recoverable.
- Deleted files are not visible to students.

---

# Success Criteria

The File Management system is considered complete when administrators can:

- Upload files
- Validate uploads
- Replace files
- Archive resources
- Restore archived resources
- Delete resources
- Search stored files
- Maintain organized and secure academic content
