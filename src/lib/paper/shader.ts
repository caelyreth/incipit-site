/**
 * The ground: laid paper, as the app's onboarding once printed it
 * (internal/ui/onboarding/paper.kage), carried to the web. Fine laid lines
 * run across a few points apart; the chain lines that held them stand far
 * apart down it, the sheet a little thicker beside each; a cloud of
 * formation, as a sheet held to the light shows; a fibre grain in every
 * pixel; light falling from above; and one wash of the accent bleeding in
 * from a corner, sliding only as the pages turn. Every term is closed
 * form.
 *
 * The lines belong to the sheet, so they travel with the scroll; the light
 * and the wash belong to the window, so they stay.
 */
export const vertex = /* glsl */ `#version 300 es
in vec2 corner;
void main() {
  gl_Position = vec4(corner, 0.0, 1.0);
}
`

export const fragment = /* glsl */ `#version 300 es
precision highp float;

uniform vec2 size;      // the window, in CSS pixels
uniform float scale;    // device pixels per CSS pixel
uniform float scroll;   // how far the sheet has moved up, in CSS pixels
uniform vec3 ground;
uniform vec4 line;      // rgb, and how strongly the lines show
uniform vec4 wash;      // rgb, and how strongly the accent bleeds
uniform float light;
uniform float drift;

out vec4 color;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

// A line width wide at distance d from its middle, its edges a pixel soft.
float rule(float d, float width, float aa) {
  return 1.0 - smoothstep(width * 0.5, width * 0.5 + aa, d);
}

void main() {
  vec2 view = vec2(gl_FragCoord.x, size.y * scale - gl_FragCoord.y) / scale;
  vec2 uv = view / size;
  vec2 pos = view + vec2(0.0, scroll);
  float aa = 1.0 / scale;

  // Laid lines, 3.2 points apart, wavering as the wires did.
  float laidPitch = 3.2;
  float y = pos.y + 0.6 * sin(pos.x / 97.0 + pos.y / 310.0);
  float laid = rule(abs(fract(y / laidPitch) - 0.5) * laidPitch, 0.55, aa);

  // Chain lines, 118 points apart, and the sheet thicker beside each.
  float chainPitch = 118.0;
  float x = pos.x + 1.4 * sin(pos.y / 140.0);
  float dc = abs(fract(x / chainPitch) - 0.5) * chainPitch;
  float chain = rule(dc, 0.9, aa);
  float beside = exp(-dc * dc / 260.0);

  // Formation: the fibres gather unevenly, a cloud seen against the light.
  float cloud = noise(pos / 46.0) * 0.6 + noise(pos / 17.0) * 0.4;

  vec3 col = ground;
  col = mix(col, line.rgb, (0.6 * laid + 0.3 * chain + 0.45 * beside) * line.a);
  col = mix(col, line.rgb, (cloud - 0.5) * line.a * 0.9);

  // The accent bleeds in from the lower right, slid by the pages.
  vec2 at = vec2(0.92 - 0.06 * sin(drift * 0.9), 1.05 + 0.03 * sin(drift * 1.7));
  vec2 d = (uv - at) * vec2(size.x / size.y, 1.0);
  col = mix(col, wash.rgb, exp(-dot(d, d) / 0.22) * wash.a);

  // A fainter second bleed, high on the left, answering it.
  vec2 at2 = vec2(-0.04 + 0.05 * sin(drift * 0.6), -0.08 + 0.02 * cos(drift));
  vec2 d2 = (uv - at2) * vec2(size.x / size.y, 1.0);
  col = mix(col, wash.rgb, exp(-dot(d2, d2) / 0.12) * wash.a * 0.35);

  // Light from above, and the grain of the sheet.
  col *= 1.0 + light * (0.5 - uv.y);
  col += (hash(floor(gl_FragCoord.xy - vec2(0.0, floor(scroll * scale + 0.5)))) - 0.5) * 0.022;
  color = vec4(col, 1.0);
}
`
