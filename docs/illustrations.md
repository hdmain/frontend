# Homepage artwork

The [Blender script](../scripts/render-racks.py) constructs three cabinets with separate drive sleds, heat sinks, rails, handles, patch leads, fans and a raised badge based on [the AlfaHost mark](../public/icon.svg). The machines are illustrative. The data centre photograph in the infrastructure section is a separate asset.

The left cabinet has three disk shelves and a slotted roof. The right cabinet has two vent panels and a third switch. They share the enclosure and rail positions with the central cabinet. Render the tray frames again after changing the cabinets because the moving region includes part of the left rack.

[ServerCluster](../src/components/home/ServerCluster.tsx) starts with a WebP still from a fixed camera. Each button controls one of the CPU, RAM and NVMe trays in the central cabinet. The trays move along their rails in the Blender scene. The browser only redraws the part of the frame that moves. LED positions are relative to the camera frame, so check the lights and controls after moving the camera.

The still also serves as the closed position and remains visible if the animation cannot load. Reduced motion disables blinking and jumps directly to the selected position. The closing banner uses a close-up of the same model.

## Rebuilding the artwork

Run these commands from the project root using Blender 5.3 with Cycles and Node.js with the project's packages. The Python script resets the scene in the background process. Use a separate Blender process as shown here.

```sh
blender --background --factory-startup --python-exit-code 1 --python scripts/render-racks.py -- --output coverage/studio --width 1800 --samples 80 --save
blender --background --factory-startup --python-exit-code 1 --python scripts/render-racks.py -- --output coverage/studio/close --width 1440 --samples 48 --detail
blender --background --factory-startup --python-exit-code 1 --python scripts/render-racks.py -- --output coverage/studio/slides --width 1500 --samples 32 --frames 31 --crop
node scripts/encode-racks.mjs
```

The editable Blender scene and intermediate frames stay under the ignored `coverage/studio` directory. The [encoder](../scripts/encode-racks.mjs) packs the 30 positions after the closed frame into a 6 × 5 AVIF sprite sheet. Each frame contains a 400 × 660 region starting at (360, 340) on the 1500 × 1000 image. Keep the crop and tray bounds in sync with the component. Only the two WebP renders and the AVIF sheet are needed at runtime.

The service cards in [HomeSections](../src/components/home/HomeSections.tsx) reuse the game server artwork and the individual offer images in `public`. The images are decorative. Keep the hardware descriptions and prices in HTML and the dark overlay in both themes.
