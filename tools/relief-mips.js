// Keep local contrast when many metres of hillside occupy one pixel.
// Downsample the original signal at each level. Feeding the enhanced
// version back into the filter would amplify quantisation and clipping.
export function reliefMips(source, size, channels, forest) {
  const levels = [{ data: source, width: size, height: size }];
  const gain = forest
    ? [1, 1.15, 1.42, 1.94, 2.9, 3.2, 2.4, 1.55, 1, 1]
    : [1, 1.13, 1.32, 1.55, 1.72, 1.82, 1.66, 1.3, 1, 1];
  let scratch;
  for (let width = size / 2; width >= 1; width /= 2) {
    const stride = width * 2 * channels;
    const length = width * width * channels;
    const data = new Uint8Array(length);
    // The output prefix never reaches unread rows, even with two channels.
    scratch ??= new Float32Array(length);
    const scale = gain[levels.length];
    let out = 0;
    for (let y = 0; y < width; y++) {
      for (let x = 0; x < width; x++) {
        let i = y * 2 * stride + x * 2 * channels;
        for (let c = 0; c < channels; c++, i++) {
          const avg =
            (source[i] +
              source[i + channels] +
              source[i + stride] +
              source[i + stride + channels]) *
            0.25;
          scratch[out] = avg;
          data[out++] = Math.min(255, Math.max(0, 128.5 + (avg - 128) * scale));
        }
      }
    }
    levels.push({ data, width, height: width });
    source = scratch;
  }
  return levels;
}
