# Three.js Starter Kit

Build a miniature computer desk in four stages. [Open the interactive room](https://codewithimanshu.github.io/threejs-starter-kit/)

![Miniature workspace](preview.png)

## Run it

Open `index.html` directly in a browser with WebGL 2. The compiled script, fonts and scene are local. The finished room opens first. Press 01 to start from scratch.

## Rebuild the room

1. **Camera** · Move the camera slider. The parallel sides of the grid stay parallel. In `studio.js`, change the 8.9 minimum horizontal span to 12 and rebuild to leave more space around the room.
2. **Light** · Press 02. Move the light between −6 and 6. Compare the shadow on the floor. Reduce the height in `light.position.set` to lengthen shadows.
3. **Furniture** · Press 03. The helper takes a color, center position, dimensions and optional corner radius. Add `box(orange, 1.55, 2.25, -1.42, .3, .3, .3)` before `group=groups[2]` to put a cube above the books.
4. **Picking** · Press 04. Tap or click the computer, or focus the monitor switch and press Enter. The raycaster turns the pointer position into a ray. A hit on the computer group activates the same switch as the keyboard.

## Edit and test

Use Node 22+ and npm. Run the following from this folder. Repeat the build after every change to the source and reload the browser.

```sh
npm install
npm run build
npx playwright install chromium
npm test
```

The checks cover touch, mouse, keyboard, lighting, camera, stage selection and layout at two widths. If the room stays static, enable hardware acceleration and check WebGL 2 availability.

## Credits

[Three.js](Three-LICENSE.txt), [Manrope](Manrope-LICENSE.txt) and [IBM Plex Mono](IBM-Plex-Mono-LICENSE.txt) are bundled with their licenses.

Himanshu Kumar · [GitHub](https://github.com/codewithimanshu) · [LinkedIn](https://www.linkedin.com/in/codewithimanshu) · [Instagram](https://instagram.com/codewithimanshu)
