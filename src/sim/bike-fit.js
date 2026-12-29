// The post, saddle and seated pelvis move together in bicycle space.
export const saddleRise = 0.046;

// Tube radii of the rendered tyre cross sections, in metres.
export const carbonTyre = 0.015;
export const raceTyre = 0.017;

export const halfWheelbase = 0.51;

// Lateral wheel speed as a fraction of total speed, i.e. sin(heading).
// Steering, heading and apparent wind share this physical bound.
export const maxCrossFraction = 0.38;
