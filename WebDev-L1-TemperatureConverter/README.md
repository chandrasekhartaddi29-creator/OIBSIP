# Temperature Converter

**Oasis Infobyte Web Development Internship — Level 1, Task 3**

A clean, beginner-friendly, responsive **Temperature Converter** web application built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** — with zero external libraries or frameworks.

---

## Features

- Convert smoothly between **Celsius (°C)**, **Fahrenheit (°F)**, and **Kelvin (K)**.
- **Swap Units (`⇄`)** button to quickly reverse `From` and `To` units.
- **Friendly Input Validation** for empty fields, non-numeric text, and invalid formats.
- **Absolute Zero Protection** preventing physically impossible temperatures:
  - Below `-273.15 °C`
  - Below `-459.67 °F`
  - Below `0 K`
- **All-3-Scales Summary** displaying Celsius, Fahrenheit, and Kelvin side by side after each conversion.
- **Formula Display** showing the exact conversion formula used.
- **Dynamic Thermometer Indicator** that responds to temperature range (`cold`, `mild`, `warm`, `hot`).
- **Quick Reference Presets** (`Absolute Zero`, `Water Freezes`, `Room Temp`, `Body Temp`, `Water Boils`).
- **Reset Button** to clear inputs, errors, and results back to default (`Celsius → Fahrenheit`).
- **Fully Responsive** on desktop, tablet, and mobile screens.

---

## Conversion Formulas Used

All conversions use **Celsius** as a clean intermediate step inside `script.js`:

| Conversion | Formula |
| --- | --- |
| Celsius → Fahrenheit | `(°C × 9/5) + 32` |
| Celsius → Kelvin | `°C + 273.15` |
| Fahrenheit → Celsius | `(°F − 32) × 5/9` |
| Fahrenheit → Kelvin | `(°F − 32) × 5/9 + 273.15` |
| Kelvin → Celsius | `K − 273.15` |
| Kelvin → Fahrenheit | `(K − 273.15) × 9/5 + 32` |

---

## Folder Structure

```text
WebDev-L1-TemperatureConverter/
├── index.html   # Semantic HTML5 markup & accessible UI
├── style.css    # Modern responsive CSS3 styling & thermometer states
├── script.js    # Commented conversion formulas, validation & events
└── README.md    # Project overview & instructions
```

---

## How to Run Using VS Code Live Server

1. Open **VS Code**.
2. Open **Extensions** (`Ctrl+Shift+X`), search for **Live Server** (by *Ritwick Dey*), and install it if not already installed.
3. Go to **File → Open Folder...** and select `OIBSIP/WebDev-L1-TemperatureConverter`.
4. Right-click `index.html` and click **Open with Live Server** (or click **Go Live** in the bottom-right corner).
5. Your default browser will open automatically (typically at `http://127.0.0.1:5500/index.html`).

> You can also open `index.html` directly in any web browser — no build step or server is required.

---

## Technologies Used

- **HTML5**
- **CSS3** (Custom Properties, Flexbox, Grid, Media Queries)
- **Vanilla JavaScript (ES6+)** — no React, Bootstrap, or other frameworks
