# Academic Hub Documentation

## Overview

The Academic Hub is the core module of SUST MedBase.

It serves as the official academic library for students of the Faculty of Medicine at Sudan University of Science and Technology (SUST).

The Academic Hub is designed to provide a structured, searchable, and scalable environment where students can access all academic resources from a single platform.

Unlike a traditional file repository, the Academic Hub is built as a content management system (CMS), allowing administrators to continuously organize, update, and expand educational content without requiring changes to the application's source code.

---

# Objectives

The Academic Hub aims to:

* Organize all academic resources in one place.
* Eliminate duplicated content.
* Provide fast navigation between subjects.
* Support multiple resource types.
* Support both uploaded files and external resources.
* Keep the system maintainable as content grows.
* Allow administrators to manage everything through the dashboard.

---

# Academic Hub Structure

The Academic Hub is organized into three main sections.

## 1. Study Years

Students can browse subjects according to their academic year and semester.

Example:

* Year 1
* Year 2
* Year 3
* Year 4
* Year 5
* Year 6

Each year contains its own semesters and subjects.

---

## 2. Basic Sciences

This section contains foundational medical sciences.

Examples include:

* Anatomy
* Physiology
* Biochemistry
* Pathology
* Pharmacology
* Microbiology

These subjects remain accessible regardless of the student's current academic year.

---

## 3. Clinical Subjects

This section groups subjects by clinical specialty.

Examples include:

* Cardiovascular
* Respiratory
* Gastroenterology
* Neurology
* Surgery
* Internal Medicine

This organization provides an alternative way to reach the same subject pages.

---

# Single Subject Principle

Each subject exists only once inside the entire system.

Multiple navigation paths may lead to that subject, but only one Subject Page should exist.

For example:

Year 4

→ Cardiovascular System

and

Clinical Subjects

→ Cardiovascular System

must both open the exact same page.

This principle prevents duplicated content and simplifies maintenance.

---

# Core Components

The Academic Hub consists of the following major components:

* Subject Pages
* Resource Management
* Search System
* Dynamic Tabs
* Dynamic Sub Tabs
* Resource Viewer
* Administrator Management

Each component is documented separately inside this folder.

---

# Documentation Index

This folder contains the following documents:

* architecture.md
* subject-page.md
* resources.md
* admin-management.md
* search-system.md
* future-expansion.md

Each document explains one part of the Academic Hub in detail.

---

# Design Philosophy

The Academic Hub follows these principles:

* Single Source of Truth
* Dynamic Content Management
* Modular Design
* Reusable Templates
* Future-Proof Architecture
* Zero Hardcoded Academic Content
* Administrator-Friendly Management

These principles should never be violated during future development.

---

# Future Growth

The Academic Hub is intentionally designed for continuous expansion.

New:

* Resource Categories
* Subject Sections
* Study Tools
* AI Features
* Learning Resources

should be added without changing the core architecture.

The structure should remain stable while allowing unlimited academic content to be added over time.
