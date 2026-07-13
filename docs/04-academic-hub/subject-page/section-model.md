# Section Model Specification

A Section is a logical container used to organize Resources inside a Main Tab.

Each Section should support the following properties.

---

## Basic Information

* Section Name
* Optional Description
* Optional Cover Image / Icon
* Display Order
* Visibility Status (Visible / Hidden)
* Archive Status

---

## Description

The description provides additional context about the Section.

Examples:

### Videos

**Ninja Nerd**

Complete Cardiovascular playlist covering anatomy, physiology, pathology and clinical concepts.

---

### References

**Robbins**

Recommended pathology textbook for this subject.

---

Descriptions are optional.

If no description is provided, the interface should automatically hide the description area.

---

## Cover Image

Sections may optionally include:

* Cover Image
  or
* Icon

Examples:

* YouTube Logo
* Book Cover
* University Logo

The Cover Image is intended only to improve visual organization.

It should never be required.

---

## Display Order

Administrators should be able to reorder Sections manually.

The frontend must always display Sections according to the saved order.

---

## Visibility

Sections support two visibility states.

Visible

The Section appears for students.

Hidden

The Section is only visible to administrators.

This allows administrators to prepare content before publishing it.

---

## Archive

Archived Sections are removed from student view without deleting their contents.

Administrators can restore archived Sections at any time.

Permanent deletion should be avoided.

---

## Resource Counter

Each Section should automatically display the number of Resources it contains.

Example:

Videos

Ninja Nerd

12 Resources

This value should update automatically whenever Resources are added or removed.

---

## Future Compatibility

Sections should be designed to support future features including:

* Tags
* Difficulty Level
* Estimated Study Time
* Featured Sections
* AI-generated Summaries

No architectural changes should be required to support these additions.

---

## Design Principles

Every Section should follow these principles:

* Dynamic
* Optional Description
* Optional Cover Image
* Manual Ordering
* Automatic Resource Counting
* Visibility Control
* Archive Support
* Future-Proof Design
