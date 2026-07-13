# 08-database-design.md

# Academic Hub — Database Design

## Overview

The Academic Hub database is designed to organize all academic resources in a structured, scalable, and maintainable way. It supports academic years, semesters, subjects, resource categories, uploaded files, and administrator management.

---

# Objectives

- Store academic content efficiently
- Maintain clear relationships between data
- Support future scalability
- Prevent duplicated data
- Improve search performance
- Simplify maintenance

---

# Database Structure

The Academic Hub database consists of the following main entities:

- Academic Years
- Semesters
- Subjects
- Resource Categories
- Resources
- Administrators
- Activity Logs

---

# Academic Years

Each academic year represents one study level.

Fields:

- ID
- Name
- Description
- Display Order
- Status
- Created At
- Updated At

Example:

- Year 1
- Year 2
- Year 3
- Year 4
- Year 5
- Year 6

---

# Semesters

Each semester belongs to one academic year.

Fields:

- ID
- Academic Year ID
- Name
- Display Order
- Status
- Created At
- Updated At

Example:

Year 3

- Semester 5
- Semester 6

---

# Subjects

Each subject belongs to one semester.

Fields:

- ID
- Semester ID
- Name
- Code
- Description
- Display Order
- Status
- Created At
- Updated At

Example:

Semester 5

- Pathology
- Pharmacology
- Community Medicine

---

# Resource Categories

Each resource belongs to one category.

Default categories:

- Lecture Notes
- Study Summaries
- Books
- Past Papers
- Quiz Bank
- OSCE Materials
- Clinical Cases

Fields:

- ID
- Name
- Description
- Display Order
- Status

---

# Resources

This is the main table containing all uploaded educational materials.

Fields:

- ID
- Title
- Description
- Academic Year ID
- Semester ID
- Subject ID
- Category ID
- File Name
- File Type
- File Size
- File URL
- Thumbnail URL
- Version
- Uploaded By
- Upload Date
- Last Updated
- Status

---

# Administrators

Stores administrator accounts.

Fields:

- ID
- Full Name
- Email
- Role
- Status
- Last Login
- Created At

Roles:

- Super Admin
- Content Admin

---

# Activity Logs

Records all administrator activities.

Fields:

- ID
- Administrator ID
- Action
- Resource
- Date
- Time
- IP Address

Example actions:

- Upload
- Edit
- Replace
- Archive
- Delete
- Login
- Logout

---

# Entity Relationships

Academic Year

↓

Semester

↓

Subject

↓

Category

↓

Resource

Each resource must belong to one:

- Academic Year
- Semester
- Subject
- Category

---

# Resource Status

Available statuses:

- Draft
- Published
- Archived
- Deleted

---

# Naming Convention

Resource names should be clear and descriptive.

Example:

Pharmacology - CVS Lecture 01

Pathology - Renal Summary

Medicine - OSCE Cardiology

---

# Data Integrity Rules

- Every semester belongs to one academic year.
- Every subject belongs to one semester.
- Every resource belongs to one subject.
- Every resource belongs to one category.
- Duplicate resources are not allowed.
- Resources cannot exist without a valid subject.
- Deleted resources are hidden from students.

---

# Storage Strategy

Each uploaded file stores:

- Original File
- File URL
- File Type
- File Size
- Upload Date

The database stores metadata only, while the actual files are stored in the configured file storage system.

---

# Scalability

The database is designed to support:

- Additional academic years
- New resource categories
- Multiple administrators
- Increased resource volume
- Future platform modules

---

# Security

Database security includes:

- Role-based access
- Input validation
- Protected administrator records
- Secure file references
- Activity logging

---

# Success Criteria

The database design is considered complete when it can:

- Store all academic resources
- Organize academic years and semesters
- Organize subjects and categories
- Support administrator management
- Maintain data consistency
- Support efficient searching and filtering
- Scale for future platform expansion