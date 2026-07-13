# 07-admin-dashboard.md

# Academic Hub — Admin Dashboard

## Overview

The Admin Dashboard is the internal management system used to manage all Academic Hub content. It enables authorized administrators to organize academic resources, manage subjects, monitor platform activity, and maintain educational content without modifying the source code.

---

# Objectives

- Provide a centralized management system
- Simplify resource management
- Organize academic content
- Maintain data consistency
- Ensure secure administration
- Support future platform growth

---

# Dashboard Home

The dashboard homepage provides an overview of the Academic Hub.

Displayed information:

- Total Academic Years
- Total Semesters
- Total Subjects
- Total Resources
- Recent Uploads
- Most Downloaded Resources
- Total Downloads
- Storage Usage
- Recent Activity

---

# Academic Year Management

Administrators can manage all academic years.

Available years:

- Year 1
- Year 2
- Year 3
- Year 4
- Year 5
- Year 6

Available actions:

- Create
- Edit
- Archive
- Delete

---

# Semester Management

Each academic year contains multiple semesters.

Administrator can:

- Create Semester
- Edit Semester
- Archive Semester
- Delete Semester

---

# Subject Management

Each semester contains its own subjects.

Administrator can:

- Create Subject
- Edit Subject
- Archive Subject
- Delete Subject

Each subject contains:

- Lecture Notes
- Study Summaries
- Books
- Past Papers
- Quiz Bank
- OSCE Materials
- Clinical Cases

---

# Resource Management

Administrators manage all educational resources from a single interface.

Each resource includes:

- Title
- Description
- Academic Year
- Semester
- Subject
- Category
- File Type
- File Size
- Upload Date
- Last Updated
- Uploaded By
- Version

Available actions:

- Upload
- Edit
- Replace File
- Archive
- Delete
- Preview

---

# Upload Workflow

Publishing a new resource follows this process:

Academic Year

↓

Semester

↓

Subject

↓

Category

↓

Upload File

↓

Review Information

↓

Publish Resource

---

# Supported File Types

Documents

- PDF
- DOCX
- PPTX
- XLSX
- ZIP

Media

- MP4
- WEBM

Images

- JPG
- PNG
- WEBP

---

# Resource Categories

Resources are organized into:

- Lecture Notes
- Study Summaries
- Books
- Past Papers
- Quiz Bank
- OSCE Materials
- Clinical Cases

---

# Search

Administrators can search resources using:

- Title
- Subject
- Academic Year
- Semester
- Category
- File Type

---

# Filters

Resources can be filtered by:

- Academic Year
- Semester
- Subject
- Category
- Upload Date
- File Type

---

# Resource Preview

Before or after publishing, administrators can preview any resource.

Supported previews:

- PDF
- Images
- Videos

Available actions:

- Preview
- Full Screen
- Download
- Replace Resource

---

# Analytics

Dashboard analytics display:

- Total Downloads
- Total Views
- Popular Resources
- Popular Subjects
- Recent Upload Activity
- Storage Usage

---

# Notifications

System notifications include:

- Upload Successful
- Upload Failed
- Resource Updated
- Resource Deleted
- Storage Warning

---

# Security

Only authorized administrators can access the dashboard.

Security features:

- Authentication
- Authorization
- Protected Routes
- Activity Logging
- Secure File Uploads

---

# Permissions

## Super Admin

Permissions:

- Full Dashboard Access
- Manage Resources
- Manage Academic Structure
- Manage Users
- View Analytics
- Delete Resources
- System Configuration

---

## Content Admin

Permissions:

- Upload Resources
- Edit Resources
- Replace Files
- Delete Own Resources
- Manage Assigned Subjects

Restrictions:

- Cannot manage users
- Cannot modify system settings
- Cannot access administrator management

---

# Business Rules

- Every resource must belong to one Academic Year.
- Every resource must belong to one Semester.
- Every resource must belong to one Subject.
- Every resource must belong to one Category.
- A resource cannot be published without a file.
- File replacement keeps the same resource record.
- Deleted resources are not visible to students.
- Archived resources remain stored but hidden from students.

---

# Success Criteria

The Admin Dashboard is considered complete when administrators can:

- Manage academic years
- Manage semesters
- Manage subjects
- Upload resources
- Edit resources
- Replace files
- Preview resources
- Archive resources
- Delete resources
- Search resources
- Filter resources
- Monitor analytics
- Manage content securely