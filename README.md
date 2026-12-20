# UNIWA Assistant

An independent student engineering project for organizing course announcements, assignments and exam dates. When a deadline appears, you can open the original notice and see why it applies to your group.

## One notice, two possible exam dates

In the demo, a fictional notice gives students in group Α–Γ a Thursday exam and students in group Δ–Ω a Friday exam. Set the group in the Windows workspace and the matching date appears in Assignments & dates. The Android companion shows the same date after pairing. If the group is unknown, the demo leaves the exam date out of the phone’s Work list rather than guessing; the exam PDF remains available as course material.

![Windows Assignments & dates screen with a verified demo midterm and links to the original notice](assets/assignments-light.png)

[See the same demo midterm in the Android Work screen](assets/phone-work-a-light.png).

## What the prototype does

- Keeps original notices and attachments alongside course files and the extracted dates.
- Shows confirmed work separately from items that still need a date or applicability check.
- Pairs a Windows workspace with a Kotlin Android app. The native screens above were captured from the prototype using fictional coursework; they are not mockups.

The Windows workspace uses React and TypeScript with a Python/FastAPI and SQLite backend. The Android app uses Kotlin and Jetpack Compose.

This is a student-built prototype, not an official university service. The portfolio contains no live student data, credentials or application source.
