export async function download(path) {
  const response = await fetch(path);
  if (!response.ok) throw Error(path + " download " + response.status);
  return response;
}

// Static hosts serve the packed files as binary data without Content-Encoding.
export async function unpack(path) {
  const response = await download(path);
  const stream = response.body.pipeThrough(new DecompressionStream("gzip"));
  return new Response(stream).arrayBuffer();
}
