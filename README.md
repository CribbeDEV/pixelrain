# Pixelrain animation

A canvas animation that simulates raindrops tearing down a pixelated grid.

You are free to use this project as you please.

## Configuration

Customize the animation by adjusting these constants:

```javascript
const BACKGROUND = "BLACK";      // Background color
const PIXEL_SPACE = 6;           // Spacing between pixels
const ANIM_SPEED = 50;           // Animation frame delay (ms)
const RAIN_INTERVAL = 50;        // Time between new raindrops (ms)
```

## Usage

Simply include the script on a page with a canvas element named `pixelrain`:

```html
<canvas id="pixelrain"></canvas>
```

The animation starts automatically and handles window resizing gracefully.
