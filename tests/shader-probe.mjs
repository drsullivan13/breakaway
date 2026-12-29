// Run inside page.evaluateHandle. A full-screen triangle fills the probe
// without an internal edge or any vertex buffers.
export function shaderProbe({ size, fragment }) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const gl = canvas.getContext("webgl2", { antialias: false });
  const program = gl.createProgram();
  function attach(type, body) {
    const stage = gl.createShader(type);
    gl.shaderSource(stage, "#version 300 es\nprecision highp float;\n" + body);
    gl.compileShader(stage);
    if (!gl.getShaderParameter(stage, gl.COMPILE_STATUS))
      throw Error(gl.getShaderInfoLog(stage));
    gl.attachShader(program, stage);
  }
  attach(gl.VERTEX_SHADER, `
    void main(){
      gl_Position=vec4(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.,0.,1.);
    }`);
  attach(gl.FRAGMENT_SHADER, fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS))
    throw Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  return { gl, program };
}
