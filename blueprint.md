# Valentine's Day Card Project Blueprint

## Overview

This project is an interactive and visually appealing Valentine's Day card created using modern web technologies. It features a 3D heart rendered with Three.js, a romantic message, and elegant styling. The card is built with a custom Web Component for encapsulation and reusability.

## Project Outline

### 1. **HTML (`index.html`)**
   - Basic HTML5 structure.
   - Includes a `<script>` tag for `main.js` (as a module).
   - Includes a `<link>` tag for `style.css`.
   - Contains a custom `<valentine-card>` element with a `message` attribute.

### 2. **CSS (`style.css`)**
   - **Modern CSS Features:**
     - CSS Variables for theming (e.g., colors, fonts).
     - Modern color spaces (e.g., `oklch`) for vibrant colors.
     - Cascade Layers (`@layer`) to manage styles.
     - Logical Properties for better internationalization support.
   - **Styling:**
     - Aesthetically pleasing design with a romantic theme.
     - Responsive layout that works on all screen sizes.
     - Use of drop shadows and gradients for a premium look.
     - Custom font for the message.
     - Subtle background texture.
     - Card-like appearance with padding, border-radius, and box-shadow.

### 3. **JavaScript (`main.js`)**
   - **ES Modules:** Code is organized into modules.
   - **Three.js Dependency:** Imported from a CDN.
   - **Web Component (`<valentine-card>`):**
     - Encapsulates the card's structure, style, and behavior using Shadow DOM.
     - Contains the Three.js canvas, the message paragraph, and a "Yes!" button.
   - **Three.js for 3D Heart:**
     - Scene, camera, and `WebGLRenderer` setup.
     - A `Mesh` for the 3D heart using `ExtrudeGeometry` and a `MeshStandardMaterial` with `metalness` and `roughness` for a more realistic look.
     - A `DirectionalLight` and a moving `PointLight` to illuminate the heart.
     - Animation loop to make the heart beat.
   - **Interactivity:**
     - A "Yes!" button is present.
     - When the button is clicked, the `isConfirmed` flag is set to `true`.
     - The message text changes to "I knew you would say yes!".
     - The button is hidden after being clicked.
     - The heart's beating animation becomes faster and more pronounced when `isConfirmed` is true.

### 4. **Current Plan**
   - The interactive Valentine's card is complete.
   - The user can see a 3D beating heart and a message.
   - The user can click the "Yes!" button to confirm.
   - After confirmation, the message and heart animation change.
   - **Next step:** Await further user requests.
