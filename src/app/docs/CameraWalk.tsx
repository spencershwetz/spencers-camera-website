import { Walk, type Frame } from "../Walk";

const shutter: Frame = {
  title: "Set the shutter angle", src: "/product/framed/shutter-priority.webp",
  alt: "Shutter Priority at 180 degrees over the ocean",
  copy: "Select Shutter Priority and turn the left dial to 180°. At 24 fps that gives you 1/48 second. Leave ISO on Auto as the light changes.",
  point: [28, 79],
};
const monitor: Frame = {
  title: "Read the overlay", src: "/product/framed/el-zone-pier.webp",
  alt: "EL Zone scale above a pier at sunset",
  copy: "Turn on EL Zone. Compare the sky and the underside of the pier with the scale at the top. Turn the overlay off to check the image.",
  point: [49, 15],
};
const audio: Frame = {
  title: "Choose your microphone", src: "/product/framed/audio-input.webp",
  alt: "Input options including iPhone Microphone and a connected headset",
  copy: "Open Input. Pick the microphone you want to record with and check the tick beside its name. Speak at your normal volume and watch the meter.",
  point: [78, 56],
};
const record: Frame = {
  title: "Roll a short test", src: "/product/framed/recording.webp",
  alt: "Active recording with red timer and square stop button",
  copy: "Tap Record and watch the red timer advance. Tap the square to stop. Play the clip back and listen for clear audio before recording a full take.",
  point: [50, 87],
};
const tours: Record<string, Frame[]> = {
  "quick-start": [shutter, audio, record],
  "exposure-controls": [shutter, {
    title: "Adjust the brightness", src: "/product/framed/ev-bias.webp",
    alt: "Exposure compensation set to minus half a stop at sunset",
    copy: "With automatic exposure available, turn the EV dial toward −0.5. Compare the sky with the reflection on the sand. Return to zero if the foreground gets too dark.",
    point: [51, 78],
  }, monitor],
  "color-grading-luts": [{
    title: "Preview a look", src: "/product/framed/lut-preview-road.webp",
    alt: "Road scene with LUT Preview in the camera status bar",
    copy: "Import a .cube file under Manage LUTs. Enable LUT Preview and switch between None and the imported look. Check the bright sky and dark foliage.",
    point: [79, 8],
  }, monitor, {
    ...record, title: "Keep the Log original",
    copy: "To grade later, select a supported Apple Log format and leave Bake in LUT off. Record a test, then compare playback with LUT Preview on and off.",
  }],
};

export function CameraWalk({ id, title }: { id: string; title: string }) {
  return tours[id] ? <Walk tutorial={id.replaceAll("-", "_")} frames={tours[id]} label={title} /> : null;
}
