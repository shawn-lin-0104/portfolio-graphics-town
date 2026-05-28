# Portfolio 3: Graphics Town

An interactive 3D world built for CS559 (Computer Graphics) at the University of Wisconsin–Madison, Spring 2025. Built entirely with **Three.js**, Graphics Town is a populated, animated 3D environment the user can navigate in real time.

## Project Overview

Graphics Town is a self-contained 3D scene featuring multiple buildings, vehicles, animated characters, and environmental details — all rendered live in the browser using WebGL via Three.js. The project demonstrates scene graph composition, real-time animation, texture mapping, lighting, and camera control working together in a single interactive world.

## Features

- Navigable 3D environment with perspective camera controls
- Multiple object types: buildings, vehicles, animated characters, and scenery
- Scene graph hierarchy — objects are composed from reusable parts
- Real-time animation — objects move, rotate, and interact within the world
- Texture mapping on buildings and environmental objects
- Lighting setup with ambient and directional lights
- Custom objects built from Three.js geometry and loaded meshes

## Tech Stack

- Three.js
- JavaScript (ES6 modules)
- HTML5 / CSS

## Running Locally

```bash
python3 -m http.server 8000
# Open http://localhost:8000
```

---

# CS559 Workbook, Spring 2025

This set of web pages forms a "workbook" assignment for
CS559, Computer Graphics at the University of Wisconsin for Spring 2025.

Students should run a local web server and start with the `index.html` page.
The html files may not work as "files" without a local server.

Information about the class is available on the course web:
https://pages.graphics.cs.wisc.edu/559-sp25-regular/
https://pages.graphics.cs.wisc.edu/559-sp25-honors/

The `for_students` sub-directory contains files for the students to read and
modify. 

The `libs` sub-directory contains libraries used by the workbook. These
have separate open source licenses provided in the directories. 

The workbook content was primarily developed by Prof. Michael Gleicher with
assistance from the course staff, including Young Wu, over the years.

Students are granted the right to use the workbook content for their work
in class.

The workbook content is Copyright &copy; 2025, Michael Gleicher.

This workbook is provided under a Creative Commons Attribution-NonCommercial 4.0 International license. See https://creativecommons.org/licenses/by-nc/4.0/ for the explanation and https://creativecommons.org/licenses/by-nc/4.0/legalcode for the license itself.