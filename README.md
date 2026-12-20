# UNIWA Assistant

[Open the university planner](https://todo-amasr.github.io/uniwa-assistant-showcase/)

I built UNIWA Assistant to plan my semester at the University of West Attica. It connects a class timetable with eClass announcements, course materials, assignments and exams.

## Explore the demo

- [Calendar](https://todo-amasr.github.io/uniwa-assistant-showcase/#calendar) opens on Tuesday, 16 March 2027. Select a day to see the agenda or add a personal entry.
- [Feed](https://todo-amasr.github.io/uniwa-assistant-showcase/#feed) includes a midterm with two possible dates. Choose a group in the Optimisation Methods notice and check the matching calendar entry.
- [Deadlines](https://todo-amasr.github.io/uniwa-assistant-showcase/#deadlines) links each assessment to its sample notice. Search by course or filter the list by type.
- [Courses](https://todo-amasr.github.io/uniwa-assistant-showcase/#courses) groups timetables, sample notes and assessments by subject.
- [Study](https://todo-amasr.github.io/uniwa-assistant-showcase/#study) includes three sample physics questions.

## Inside the app

[See the v4 screens on Windows and mobile web](https://todo-amasr.github.io/uniwa-assistant-showcase/#workspace)

![The v4 Deadlines workspace with fictional exam and assignment dates](assets/work-desktop.png)

The Windows host uses Python, FastAPI, SQLite, React and TypeScript. The paired Android companion uses Kotlin and Jetpack Compose.

This is an independent student project by [Theodor Amasralis](https://github.com/TODO-AMASR). This repository contains a standalone browser demonstration and screenshots of the v4 interface. All data is fictional. Changes stay in memory until you refresh. There is no connection to a university account, eClass or an external calendar.

To run the demo locally, open `index.html` with its stylesheet, script and assets in the same folder structure.
