# 14-user-roles-and-permissions.md

# SUST MedBase — User Roles & Permissions

## Overview

This document defines the user roles and permission model for the SUST MedBase platform. It ensures that every user has access only to the features and actions appropriate for their role.

---

# Objectives

- Protect platform resources
- Define user responsibilities
- Control system access
- Maintain platform security
- Simplify permission management
- Support future expansion

---

# User Roles

The platform currently supports the following roles:

- Student
- Content Admin
- Super Admin

Each role has its own level of access.

---

# Student

Students are the primary users of the Academic Hub.

Permissions:

- Browse academic years
- Browse semesters
- Browse subjects
- View published resources
- Open supported resources
- Download available resources
- Search resources
- Filter resources
- Save favorites
- Access recently viewed resources
- Share resource links

Restrictions:

- Cannot upload resources
- Cannot edit resources
- Cannot delete resources
- Cannot access the Admin Dashboard

---

# Content Admin

Content Admins manage academic resources.

Permissions:

- Access Admin Dashboard
- Upload resources
- Edit resources
- Replace files
- Archive resources
- Delete assigned resources
- Preview resources
- Search resources
- Manage assigned subjects

Restrictions:

- Cannot manage administrators
- Cannot change system settings
- Cannot manage user accounts

---

# Super Admin

Super Admin has full access to the platform.

Permissions:

- Full Admin Dashboard access
- Manage academic years
- Manage semesters
- Manage subjects
- Manage categories
- Upload resources
- Edit resources
- Replace files
- Archive resources
- Delete resources
- Manage administrators
- View analytics
- View activity logs
- Configure system settings

---

# Authentication

Authentication is required for:

- Content Admin
- Super Admin

Students can access public academic resources without administrator authentication.

---

# Authorization

Every action is validated according to the user's assigned role.

Users cannot perform actions beyond their permissions.

---

# Protected Areas

The following sections are protected:

- Admin Dashboard
- Resource Management
- Academic Structure Management
- Analytics
- Activity Logs
- Administrator Management
- System Settings

Only authorized administrators can access these areas.

---

# Permission Validation

Before executing any protected action, the system validates:

- User Identity
- Assigned Role
- Required Permission

Unauthorized actions must be rejected.

---

# Session Management

Administrator sessions should include:

- Secure login
- Automatic session expiration
- Logout functionality
- Session validation

---

# Activity Tracking

Administrative actions should be recorded, including:

- Login
- Logout
- Upload
- Edit
- Replace
- Archive
- Delete

Each activity log stores:

- Administrator
- Action
- Date
- Time

---

# Security Rules

The permission system should ensure:

- Role-based access control
- Protected administrator routes
- Secure authentication
- Secure authorization
- Activity logging

---

# Business Rules

- Every administrator has exactly one assigned role.
- Students cannot access administrator features.
- Content Admin permissions are limited to assigned responsibilities.
- Super Admin has unrestricted administrative access.
- Every protected action requires authorization.
- Unauthorized requests must be denied.

---

# Success Criteria

The permission system is considered complete when:

- Student access is limited to academic resources
- Content Admin can manage assigned content securely
- Super Admin has full administrative control
- Protected areas are inaccessible to unauthorized users
- All administrative actions are validated and logged