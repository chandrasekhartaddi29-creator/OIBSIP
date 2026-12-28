/* =========================================================================
   Temperature Converter — Vanilla JavaScript Logic
   Oasis Infobyte Web Development Internship — Level 1, Task 3
   Supports Celsius (°C), Fahrenheit (°F), and Kelvin (K)
   ========================================================================= */

(function () {
  "use strict";

  /* -----------------------------------------------------------------------
     1. UNIT METADATA & ABSOLUTE ZERO CONSTANTS
     -----------------------------------------------------------------------
     Absolute zero is the lowest physically possible temperature:
     - Celsius:    -273.15 °C
     - Fahrenheit: -459.67 °F
     - Kelvin:        0.00 K
     ----------------------------------------------------------------------- */
  const UNITS = {
    celsius: {
      label: "Celsius",
      symbol: "°C",
      min: -273.15,
    },
    fahrenheit: {
      label: "Fahrenheit",
      symbol: "°F",
      min: -459.67,
    },
    kelvin: {
      label: "Kelvin",
      symbol: "K",
      min: 0,
    },
  };

  /* -----------------------------------------------------------------------
     2. DOM ELEMENT REFERENCES
     ----------------------------------------------------------------------- */
  const form = document.getElementById("converter-form");
  const tempInput = document.getElementById("temp-input");
  const inputUnitChip = document.getElementById("input-unit-chip");
  const fromUnitSelect = document.getElementById("from-unit");
  const toUnitSelect = document.getElementById("to-unit");
  const swapBtn = document.getElementById("swap-btn");
  const resetBtn = document.getElementById("reset-btn");

  const errorBox = document.getElementById("error-message");
  const errorText = document.getElementById("error-text");

  const resultPanel = document.getElementById("result-panel");
  const resultEquation = document.getElementById("result-equation");
  const resultValue = document.getElementById("result-value");
  const resultFormula = document.getElementById("result-formula");
  const scalesSummary = document.getElementById("scales-summary");
  const allCelsius = document.getElementById("all-celsius");
  const allFahrenheit = document.getElementById("all-fahrenheit");
  const allKelvin = document.getElementById("all-kelvin");
  const thermometerFill = document.getElementById("thermometer-fill");
  const presetButtons = Array.from(document.querySelectorAll(".preset-btn"));

  /* -----------------------------------------------------------------------
     3. TEMPERATURE CONVERSION FORMULAS
     -----------------------------------------------------------------------
     To keep conversions clean, accurate, and easy to understand, we convert
     in two simple steps using Celsius as the intermediate unit:

     Step A — Convert ANY input unit TO Celsius:
       • Celsius    → Celsius:    C = value
       • Fahrenheit → Celsius:    C = (value - 32) × (5 / 9)
       • Kelvin     → Celsius:    C = value - 273.15

     Step B — Convert Celsius TO ANY target unit:
       • Celsius    → Celsius:    result = C
       • Celsius    → Fahrenheit: result = (C × 9 / 5) + 32
       • Celsius    → Kelvin:     result = C + 273.15

     Direct equivalent formulas shown in the UI:
       • °C → °F: (°C × 9/5) + 32
       • °C → K:  °C + 273.15
       • °F → °C: (°F − 32) × 5/9
       • °F → K:  (°F − 32) × 5/9 + 273.15
       • K  → °C: K − 273.15
       • K  → °F: (K − 273.15) × 9/5 + 32
     ----------------------------------------------------------------------- */
  function toCelsius(value, fromUnit) {
    switch (fromUnit) {
      case "celsius":
        return value;
      case "fahrenheit":
        return (value - 32) * (5 / 9);
      case "kelvin":
        return value - 273.15;
      default:
        throw new Error(`Unsupported unit: ${fromUnit}`);
    }
  }

  function fromCelsius(celsiusValue, toUnit) {
    switch (toUnit) {
      case "celsius":
        return celsiusValue;
      case "fahrenheit":
        return celsiusValue * (9 / 5) + 32;
      case "kelvin":
        return celsiusValue + 273.15;
      default:
        throw new Error(`Unsupported unit: ${toUnit}`);
    }
  }

  function getFormulaLabel(fromUnit, toUnit) {
    if (fromUnit === toUnit) {
      return `Same unit selected (${UNITS[fromUnit].symbol}) — no conversion needed`;
    }

    const formulas = {
      "celsius->fahrenheit": "Formula: (°C × 9/5) + 32",
      "celsius->kelvin": "Formula: °C + 273.15",
      "fahrenheit->celsius": "Formula: (°F − 32) × 5/9",
      "fahrenheit->kelvin": "Formula: (°F − 32) × 5/9 + 273.15",
      "kelvin->celsius": "Formula: K − 273.15",
      "kelvin->fahrenheit": "Formula: (K − 273.15) × 9/5 + 32",
    };

    return formulas[`${fromUnit}->${toUnit}`] || "";
  }

  /* -----------------------------------------------------------------------
     4. FORMATTING & VALIDATION HELPERS
     ----------------------------------------------------------------------- */
  function formatNumber(num) {
    // Prevent floating-point artifacts like -0.00
    const cleaned = Math.abs(num) < 1e-9 ? 0 : num;
    // Trim unnecessary trailing zeroes while keeping up to 2 decimal places
    return Number(cleaned.toFixed(2)).toLocaleString("en-US", {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    });
  }

  function validateTemperatureInput(rawText, fromUnit) {
    const trimmed = rawText.trim();

    if (trimmed === "") {
      return {
        valid: false,
        message: "Please enter a temperature value before converting.",
      };
    }

    // Strict decimal number pattern (supports negative/positive integers & decimals)
    const numericPattern = /^[+-]?(\d+(\.\d+)?|\.\d+)$/;
    if (!numericPattern.test(trimmed)) {
      return {
        valid: false,
        message: "Invalid input. Please enter a valid number (for example: 25, -10.5, or 300).",
      };
    }

    const value = Number(trimmed);
    if (!Number.isFinite(value)) {
      return {
        valid: false,
        message: "That number is outside the supported range. Please try a smaller value.",
      };
    }

    // Absolute zero check
    const unitInfo = UNITS[fromUnit];
    if (value < unitInfo.min) {
      return {
        valid: false,
        message: `Temperature cannot be below absolute zero (${unitInfo.min} ${unitInfo.symbol}).`,
      };
    }

    return { valid: true, value };
  }

  function showError(message) {
    errorText.textContent = message;
    errorBox.hidden = false;
    tempInput.classList.add("is-invalid");
    tempInput.setAttribute("aria-invalid", "true");
  }

  function clearError() {
    errorText.textContent = "";
    errorBox.hidden = true;
    tempInput.classList.remove("is-invalid");
    tempInput.setAttribute("aria-invalid", "false");
  }

  /* -----------------------------------------------------------------------
     5. THERMOMETER VISUAL & THERMAL STATE
     ----------------------------------------------------------------------- */
  function updateThermometer(celsiusValue) {
    // Map -50 °C (8%) to 120 °C (100%) for an expressive visual meter
    const minScale = -50;
    const maxScale = 120;
    const ratio = (celsiusValue - minScale) / (maxScale - minScale);
    const percent = Math.max(8, Math.min(100, ratio * 100));

    // Match orientation with CSS mobile layout (horizontal <= 580px)
    const isMobileHorizontal = window.matchMedia("(max-width: 580px)").matches;
    if (isMobileHorizontal) {
      thermometerFill.style.width = `${percent}%`;
      thermometerFill.style.height = "100%";
    } else {
      thermometerFill.style.height = `${percent}%`;
      thermometerFill.style.width = "100%";
    }

    let state = "mild";
    if (celsiusValue <= 5) {
      state = "cold";
    } else if (celsiusValue <= 26) {
      state = "mild";
    } else if (celsiusValue <= 45) {
      state = "warm";
    } else {
      state = "hot";
    }

    resultPanel.setAttribute("data-thermal", state);
  }

  let lastCelsiusValue = null;

  /* -----------------------------------------------------------------------
     6. CONVERT & RENDER RESULT
     ----------------------------------------------------------------------- */
  function handleConvert() {
    const fromUnit = fromUnitSelect.value;
    const toUnit = toUnitSelect.value;

    const check = validateTemperatureInput(tempInput.value, fromUnit);
    if (!check.valid) {
      showError(check.message);
      tempInput.focus();
      return;
    }

    clearError();

    const inputValue = check.value;
    const celsiusValue = toCelsius(inputValue, fromUnit);
    const fahrenheitValue = fromCelsius(celsiusValue, "fahrenheit");
    const kelvinValue = fromCelsius(celsiusValue, "kelvin");
    const convertedValue = fromCelsius(celsiusValue, toUnit);

    lastCelsiusValue = celsiusValue;

    resultPanel.classList.remove("is-empty");
    resultEquation.textContent = `${formatNumber(inputValue)} ${UNITS[fromUnit].symbol} equals`;
    resultValue.textContent = `${formatNumber(convertedValue)} ${UNITS[toUnit].symbol}`;
    resultFormula.textContent = getFormulaLabel(fromUnit, toUnit);

    allCelsius.textContent = `${formatNumber(celsiusValue)} °C`;
    allFahrenheit.textContent = `${formatNumber(fahrenheitValue)} °F`;
    allKelvin.textContent = `${formatNumber(kelvinValue)} K`;
    scalesSummary.hidden = false;

    updateThermometer(celsiusValue);
  }

  /* -----------------------------------------------------------------------
     7. RESET, SWAP & PRESET HANDLERS
     ----------------------------------------------------------------------- */
  function updateInputUnitChip() {
    inputUnitChip.textContent = UNITS[fromUnitSelect.value].symbol;
  }

  function handleReset() {
    clearError();
    tempInput.value = "";
    fromUnitSelect.value = "celsius";
    toUnitSelect.value = "fahrenheit";
    updateInputUnitChip();

    lastCelsiusValue = null;
    resultPanel.classList.add("is-empty");
    resultPanel.setAttribute("data-thermal", "neutral");
    resultEquation.innerHTML = "Enter a temperature and click <strong>Convert</strong>";
    resultValue.textContent = "—";
    resultFormula.textContent = "Supports Celsius (°C), Fahrenheit (°F), and Kelvin (K)";
    scalesSummary.hidden = true;

    const isMobileHorizontal = window.matchMedia("(max-width: 580px)").matches;
    if (isMobileHorizontal) {
      thermometerFill.style.width = "36%";
      thermometerFill.style.height = "100%";
    } else {
      thermometerFill.style.height = "36%";
      thermometerFill.style.width = "100%";
    }

    tempInput.focus();
  }

  function handleSwap() {
    const tempUnit = fromUnitSelect.value;
    fromUnitSelect.value = toUnitSelect.value;
    toUnitSelect.value = tempUnit;
    updateInputUnitChip();

    // If a valid number is already entered, convert automatically after swapping
    if (tempInput.value.trim() !== "") {
      handleConvert();
    } else {
      clearError();
    }
  }

  /* -----------------------------------------------------------------------
     8. EVENT LISTENERS
     ----------------------------------------------------------------------- */
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handleConvert();
  });

  fromUnitSelect.addEventListener("change", () => {
    updateInputUnitChip();
    clearError();
  });

  toUnitSelect.addEventListener("change", clearError);

  tempInput.addEventListener("input", () => {
    if (!errorBox.hidden) {
      clearError();
    }
  });

  swapBtn.addEventListener("click", handleSwap);
  resetBtn.addEventListener("click", handleReset);

  presetButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-preset-value");
      const unit = btn.getAttribute("data-preset-unit");
      tempInput.value = value;
      fromUnitSelect.value = unit;
      if (toUnitSelect.value === unit) {
        toUnitSelect.value = unit === "celsius" ? "fahrenheit" : "celsius";
      }
      updateInputUnitChip();
      handleConvert();
    });
  });

  // Keep thermometer fill orientation accurate when resizing across mobile breakpoint
  window.addEventListener("resize", () => {
    if (lastCelsiusValue !== null) {
      updateThermometer(lastCelsiusValue);
    } else {
      const isMobileHorizontal = window.matchMedia("(max-width: 580px)").matches;
      if (isMobileHorizontal) {
        thermometerFill.style.width = "36%";
        thermometerFill.style.height = "100%";
      } else {
        thermometerFill.style.height = "36%";
        thermometerFill.style.width = "100%";
      }
    }
  });

  // Initialize chip display on load
  updateInputUnitChip();
})();
