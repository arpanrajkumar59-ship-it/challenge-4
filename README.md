# Volunteer Copilot AI - FIFA World Cup 2026 (Enhanced Smart Stadium Suite)

**Volunteer Copilot AI** is a premium, smart stadium and tournament operations control console designed for ground officers and volunteers managing crowd safety, spectator routing, accessibility pathways, and incident logging at the **FIFA World Cup 2026**.

This application is built with pure web technologies and runs fully offline by simply opening the entry file in any modern web browser.

---

## 🚀 How to Run

1. **Download/Extract** the project folder containing the files.
2. **Double-click** on the [index.html](file:///f:/VIRTUAL_PROMPTWAR/CHALLENGE%204/index.html) file (or right-click and choose "Open With" your web browser of choice e.g., Google Chrome, Microsoft Edge, Mozilla Firefox, or Apple Safari).
3. **No server, Node.js, npm, or external CDN dependencies** are required. It operates fully client-side and offline.

---

## 📂 Folder Structure

```text
Volunteer-Copilot-AI/
│
├── index.html         # Application viewport structure, SVG Stadium Heatmap, and navigation layouts
├── style.css          # Glassmorphic layout grid, premium light/dark color variables, and transition animations
├── script.js          # Operations state controls, Google Maps routing paths, QR generator, and Canvas engines
├── crowd-data.json    # Initial stadium configuration database, schedules, and weather telemetry
└── README.md          # Project user manual & documentation
```

---

## 🌟 Key Features

1. **Home Operations Hub**: High-visibility KPI gauges (Live spectator counts, online volunteer registers, AI status), a rolling operations ticker feed, Live weather widgets, and upcoming Group Stage schedules.
2. **Interactive SVG Stadium Heatmap**: A custom vector layout representing MetLife Stadium's bird's-eye view, divided into color-coded sections for Gates A, B, C, D, and E that pulse in real-time (Green for low, Yellow for medium, Red for critical) matching live densities.
3. **Crowd Prediction Dashboard**: Real-time traffic indicators for Gates A-E illustrating load percentages, wait times, risk factors, and predictive trends.
4. **AI Reasoning Copilot Chat**: An interactive natural language processing chat module mimicking Gemini operations models that evaluates spectator patterns, security alerts, and gate bottlenecks.
5. **Emergency Console**: Single-click panic alarm mobilization which sets gates to evacuation status, renders safety paths, displays local aid points, and logs evacuation directions.
6. **Google Maps Simulator**: Renders a vector path-routing map drawing transit directions, walking pathways, highway lanes, or express shuttle lanes directly to the stadium address (*1 MetLife Stadium Dr, East Rutherford, NJ 07073*).
7. **Accessibility Navigator**: Dynamic routing assistant customized for wheelchair users, senior citizens, blind spectators, and families with strollers.
8. **Volunteer profiling**: Interactive profile card supporting identity photo uploading (via FileReader APIs) and on-screen QR Code generation mapping user credentials onto a vector QR layout.
9. **Incident Logging Hub**: Streamlined incident reporting form that logs occurrences, maps locations, assigns priorities, and prints AI-suggested resolutions.
10. **HTML5 Canvas Statistics**: Pure Canvas-drawn statistics illustrating real-time gate capacities versus current spectator loads, and historical risk level trends.
11. **Drag & Drop CSV / JSON Sync**: Immediate uploader allowing users to drag and drop custom sensor metrics to update the stadium state on the fly.
12. **Multilingual translation (6 Languages)**: Full native translations across English, Spanish, Hindi, French, Portuguese, and Arabic.
13. **Vibrant Bright Theme**: Transitions between dark glassmorphism and a custom-blended bright theme mixing neon-mint, cyber-teal, and soft lavender with high-contrast slate text.

---

## 📊 Upload Data Specifications

You can upload custom operations files to sync the live state using the drag-and-drop zone in the **Reports & Analytics** tab.

### CSV Format Example
Save the following columns as a `.csv` file:
```csv
gate,crowdPercentage,waitingTime
Gate A,85,22
Gate B,55,10
Gate C,94,38
Gate D,30,4
Gate E,62,12
```

### JSON Format Example
Save the following structure as a `.json` file:
```json
{
  "gates": [
    { "id": "Gate A", "crowdPercentage": 40, "waitingTime": 5, "flowRate": 110 },
    { "id": "Gate B", "crowdPercentage": 82, "waitingTime": 21, "flowRate": 140 },
    { "id": "Gate C", "crowdPercentage": 95, "waitingTime": 42, "flowRate": 70 }
  ]
}
```

---

*Engineered for Smart Stadium Operations | FIFA World Cup 2026*
