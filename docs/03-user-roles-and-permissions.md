# SUST MedBase – User Roles & Permissions

# Overview

SUST MedBase follows a role-based permission system (RBAC).

Every user interacts with the platform according to a predefined role.

The goal is to:

* Keep the platform secure.
* Prevent unauthorized content modification.
* Allow multiple administrators to work simultaneously.
* Make future expansion easier.

---

# User Types

The platform currently defines the following user roles:

1. Visitor
2. Student
3. Academic Admin
4. Community Admin
5. Super Admin

Additional roles may be introduced in future versions.

---

# Visitor

A Visitor is any user who has not yet entered the Student Access Code.

Permissions:

✅ View Landing Page

✅ View Portal Introduction

❌ Access Academic Hub

❌ Access Community

❌ Access Study Hub

❌ Download Resources

❌ View Internal Content

Purpose:

Visitors should only see enough information to understand the platform before entering the Access Code.

---

# Student

Students do not create personal accounts in Version 1.

Instead, they gain access using a shared Student Access Code distributed internally within the Faculty of Medicine.

Once access is granted, students can browse the platform without registration.

Student Permissions:

✅ Browse Academic Hub

✅ Browse Community

✅ Browse Announcements

✅ Browse Subject Pages

✅ Search Resources

✅ Download Files

✅ Open External Links

✅ Watch Videos

✅ Comment on Community Posts

✅ Like / Dislike Posts and Comments

❌ Create Posts

❌ Upload Files

❌ Edit Resources

❌ Delete Content

❌ Access Admin Dashboard

Version 1 intentionally avoids requiring student accounts in order to reduce complexity and simplify adoption.

---

# Student Identity

Since students do not have accounts, certain interactions require temporary identity.

Examples:

Community Comments

When submitting a comment, the student is asked to enter a display name.

The entered name is used only for that comment and does not create an account.

This keeps interaction simple while avoiding unnecessary registration.

---

# Access Code System

Instead of student registration, the platform uses an internal Access Code.

Purpose:

* Restrict access to SUST medical students.
* Prevent public access.
* Eliminate unnecessary account creation.
* Simplify onboarding.

The Access Code can be changed by the Super Admin whenever necessary.

Future versions may replace or complement this system with authenticated student accounts if required.

---

# Academic Admin

Academic Admins manage all academic content.

Permissions:

✅ Create Subjects

✅ Edit Subjects

✅ Archive Subjects

✅ Create Main Tabs

✅ Edit Main Tabs

✅ Create Sub Tabs

✅ Edit Sub Tabs

✅ Upload Files

✅ Add External Links

✅ Edit Resources

✅ Archive Resources

✅ Manage Search Metadata

❌ Manage Community

❌ Manage Other Admins

❌ Change System Settings

Academic Admins should be responsible only for educational content.

---

# Community Admin

Community Admins manage student communication.

Permissions:

✅ Create Posts

✅ Edit Posts

✅ Archive Posts

✅ Publish Announcements

✅ Publish Events

✅ Manage Associations

✅ Manage Committees

✅ Moderate Comments

✅ Remove Inappropriate Content

❌ Edit Academic Resources

❌ Change Platform Settings

---

# Super Admin

The Super Admin has unrestricted access.

Responsibilities include:

Academic Management

Community Management

Administrator Management

Platform Configuration

Security

Access Code Management

Future Modules

System Monitoring

Permissions:

✅ Full Access

---

# Administrative Accounts

Unlike students, administrators always have permanent accounts.

Each administrator should have:

* Username
* Password
* Assigned Role

Future enhancements may include:

* Two-Factor Authentication (2FA)
* Email Verification
* Login History
* Session Management

---

# Permission Philosophy

Permissions should always follow the Principle of Least Privilege.

Every administrator receives only the permissions necessary to perform assigned responsibilities.

This reduces mistakes and improves platform security.

---

# Soft Delete Policy

Administrators should avoid permanent deletion whenever possible.

Instead:

Resources

Subjects

Posts

Tabs

Sub Tabs

should be archived rather than permanently removed.

This allows accidental deletions to be recovered.

---

# Activity Logs

Every important administrative action should be recorded.

Examples:

* Subject Created
* Resource Updated
* Resource Archived
* Post Published
* Announcement Edited
* Access Code Changed

Each log entry should include:

* Administrator
* Action
* Date
* Time

This improves accountability and simplifies troubleshooting.

---

# Future Role Expansion

The permission system is intentionally designed for expansion.

Possible future roles include:

* Year Representative
* Committee Leader
* Event Coordinator
* Study Hub Moderator
* Content Reviewer
* Media Team
* Technical Administrator

The architecture should allow additional roles without redesigning the permission system.

---

# Permission Design Principles

The permission system follows these rules:

* Students should never require permanent accounts in Version 1.
* Administrative accounts are mandatory.
* Every permission should belong to a role.
* Every role should have a clearly defined responsibility.
* Permanent deletion should be avoided.
* Administrative actions should be logged.
* Future expansion must remain simple.

These principles should guide every future decision regarding authentication and authorization.
