// Delta from a plane through the west, north and north-west samples.
// Integer overflow in the typed arrays is intentional and exactly reversible.
export const surveys = {
  near: { Type: Uint16Array, stride: 49, size: 651 * 2403 },
  terrain: { Type: Int16Array, stride: 1280, size: 1280 * 640 },
  relief: { Type: Uint8Array, stride: 2048, size: 2048 * 1024 },
};
export function restoreSurvey(name, buffer) {
  const { Type, stride, size } = surveys[name];
  const data = new Type(buffer);
  if (data.length !== size) throw Error("Incomplete survey " + name);
  for (let i = 1; i < stride; i++) data[i] += data[i - 1];
  data[stride] += data[stride - 1] + data[0];
  for (let i = stride + 1; i < data.length; i++)
    data[i] += data[i - 1] + data[i - stride] - data[i - stride - 1];
  return buffer;
}
export async function loadSurvey(name) {
  if (typeof DecompressionStream === "function") {
    try {
      const res = await fetch(name + ".pack");
      if (!res.ok) throw Error("Survey download " + res.status);
      const stream = res.body.pipeThrough(new DecompressionStream("gzip"));
      return restoreSurvey(name, await new Response(stream).arrayBuffer());
    } catch (error) {
      console.warn("Using raw terrain for " + name, error);
    }
  }
  const raw = await fetch(name + ".bin");
  const data = await raw.arrayBuffer();
  const { Type, size } = surveys[name];
  if (!raw.ok || data.byteLength !== size * Type.BYTES_PER_ELEMENT)
    throw Error("Missing survey " + name);
  return data;
}
