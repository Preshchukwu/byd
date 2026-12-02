# Video prompts: BYD SHARK 6 (the hero model)

Click-only site: **Explore inside** plays clip 1 once, each hotspot plays its clip once, "Back" plays them in reverse.
Each clip = one clean move ending on a held frame.

Settings for every clip: image-to-video, 16:9, 1080p, 5-8 s, no audio, one continuous shot.
Use first-frame + last-frame if the tool supports it (Kling, Veo, Runway, Luma).

Paste at the end of every prompt:
> Photorealistic automotive commercial, the truck keeps exactly the same shape, no morphing, no extra vehicles, no people, no on-screen text, consistent lighting, smooth cinematic camera movement, no camera shake.

## Clip 1: fly.mp4 (exterior to x-ray)
First frame: `assets/shark6/exterior.jpg` (desert dusk). Last frame: `assets/shark6/xray.png`.
> A grey double-cab pickup sits on rippled orange sand dunes at sunset, the sun glowing low on the right. The camera starts at this wide framing and pushes slowly forward and upward in an arc. As it closes in, the paint and glass turn transparent like glass, revealing a glowing cyan flat battery pack in the chassis, an amber turbo engine at the front and a blue electric motor at the rear. The desert fades into a deep dark teal void while the truck turns to a three-quarter high-angle view. The camera settles and holds on the transparent x-ray truck, centred.

## Clip 2: room-powertrain.mp4
First frame: `assets/shark6/xray.png`.
> From the held x-ray view, the camera glides toward the front of the transparent pickup and dips onto the amber hybrid engine and the blue electric drive unit behind it. Cyan energy lines pulse from the battery into the motor. The camera arcs a few degrees and ends held on a tight close-up of the engine and drive assembly, shallow depth of field.

## Clip 3: room-battery.mp4
First frame: `assets/shark6/xray.png`.
> From the held x-ray view, the camera drops to a low side angle and glides along the chassis past the front wheel and suspension toward the large glowing cyan battery pack built into the frame. A sweep of light runs across the cells. Ends held on a slightly tilted close-up of the battery pack.

## Clip 4: room-cabin.mp4
First frame: `assets/shark6/xray.png`.
> From the held x-ray view, the camera rises and pushes through the windshield into the cabin. The glass effect solidifies into a real interior: black leather seats with orange contrast stitching, orange air vents, a wide central touchscreen and a digital cluster. Ends held on a centred driver's-eye view of the dashboard, soft studio light.

## Other models (Song Plus, Song Plus EV, Atto 2, Ti 7)
Same four prompts. Swap the first sentence to describe that car, use its image from `assets/<model>/exterior.*` as first frame, and make a matching x-ray still first (ask Magnific for "[body type] as a transparent glass x-ray shell on dark teal, cyan battery pack in the floor, blue electric motor, no text"). Build Shark 6 fully first: it's your pitch centrepiece.

## Files
Raw clips into `public/shark6/`, then `node scripts/prepare-assets.mjs shark6` (needs ffmpeg). Then rename the stills as the config expects.
