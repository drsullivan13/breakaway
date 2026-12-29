import * as T from "three";

// Concentrate the available vertices at the lips, cheek and bridge of
// the nose. Front is -Z. Section measures are in metres from the brow.
const sections = [
  [-0.115, 0.012, 0.014, -0.067],
  [-0.109, 0.032, 0.029, -0.062],
  [-0.098, 0.048, 0.046, -0.052],
  [-0.087, 0.057, 0.055, -0.04],
  [-0.079, 0.063, 0.066, -0.035],
  [-0.071, 0.067, 0.071, -0.032],
  [-0.064, 0.069, 0.074, -0.029],
  [-0.054, 0.072, 0.082, -0.018],
  [-0.048, 0.075, 0.084, -0.016],
  [-0.04, 0.078, 0.086, -0.014],
  [-0.028, 0.081, 0.089, -0.011],
  [-0.005, 0.086, 0.095, -0.004],
  [0.035, 0.089, 0.097, 0.003],
  [0.089, 0.064, 0.072, 0.012],
  [0.113, 0.024, 0.024, 0.01],
];
export function facialSurface(compact, low) {
  const steps = compact ? (low ? 16 : 24) : 36;
  const g = new T.PlaneGeometry(1, 1, steps, sections.length - 1);
  const p = g.attributes.position;
  const bell = (t) => Math.exp(-t * t);
  sections.forEach(([y, w, d, z], i) => {
    for (let j = 0; j <= steps; j++) {
      const u = (2 * j) / steps - 1;
      const angle = Math.PI * u * (0.41 + 0.59 * u * u);
      const x = -Math.sin(angle) * w;
      const front = Math.cos(angle);
      const nose =
        (0.024 * bell((y + 0.04) / 0.013) + 0.016 * bell((y + 0.014) / 0.023)) *
        bell(x / 0.012);
      const nostril =
        0.01 * bell((y + 0.048) / 0.006) * bell((Math.abs(x) - 0.011) / 0.007);
      const cheeks =
        0.009 * bell((y + 0.037) / 0.022) * bell((Math.abs(x) - 0.043) / 0.022);
      const lips = 0.003 * bell((y + 0.075) / 0.012) * bell(x / 0.022);
      p.setXYZ(
        i * (steps + 1) + j,
        x,
        y,
        z - d * front - Math.max(0, front) * (nose + nostril + cheeks + lips),
      );
    }
  });
  const a = g.index.array;
  for (let i = 0; i < a.length; i += 3) [a[i], a[i + 1]] = [a[i + 1], a[i]];
  g.computeVertexNormals();
  g.userData.region = 1;
  return g;
}

// Keep the face, eyewear and straps in a single instanced draw. Region
// zero uses the part's own paint. Markers are constant across a triangle.
export function portraitPaint(geometry, parts) {
  const regions = new Uint8Array(geometry.attributes.position.count);
  let start = 0;
  for (const part of parts) {
    const end = start + part.attributes.position.count;
    regions.fill(part.userData.region || 0, start, end);
    start = end;
  }
  geometry.setAttribute("region", new T.BufferAttribute(regions, 1));
  geometry.setAttribute(
    "bib",
    new T.InstancedBufferAttribute(new Float32Array(160), 1),
  );
  const material = new T.MeshPhongMaterial({
    vertexColors: true,
    shininess: 20,
    specular: 0x151418,
  });
  material.onBeforeCompile = (shader) => {
    const varyings = "varying vec4 facePoint; varying vec3 styleSeed;\n";
    shader.vertexShader =
      varyings +
      "attribute float region; attribute float bib;\n" +
      shader.vertexShader
        .replace(
          "#include <color_vertex>",
          `
      facePoint=vec4(position,region);
      styleSeed=fract((bib+2.)*vec3(.617,.283,.443));
      vColor=vec4(region==1. || region==3. ? color*instanceColor.rgb : color,1.);
      if(region==2.)vColor=vec4(.006,.009,.014,color.g);
    `,
        )
        .replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      if(region==1.){
        float jaw=1.-smoothstep(-.109,-.042,position.y);
        transformed.x*=1.+(styleSeed.x-.5)*.36*jaw;
        transformed.y-=jaw*(styleSeed.z-.5)*.014;
      }
    `,
        );
    shader.fragmentShader =
      varyings +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      #include <color_fragment>
      if(abs(facePoint.w-2.)<.25) diffuseColor.a=1.;
      if(abs(facePoint.w-1.)<.25){
        float x=abs(facePoint.x), y=facePoint.y;
        float front=1.-smoothstep(-.071,-.04,facePoint.z);
        float cheeks=smoothstep(.016,.047,x)*(1.-smoothstep(.0,.034,abs(y+.049)));
        diffuseColor.rgb*=mix(vec3(1.),vec3(1.08,.76,.75),cheeks);
        // Occlusion under the lens, chin and nose.
        diffuseColor.rgb*=.73+.27*smoothstep(.001,.027,abs(y+.018));
        float beard=1.-smoothstep(-.096,-.066,y-.041*smoothstep(.014,.074,x));
        beard=max(beard,(1.-smoothstep(.0,.009,abs(y+.063)))*(1.-smoothstep(.018,.032,x))*front);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.036,.021,.016),beard*smoothstep(.29,.96,styleSeed.y)*.89);
        float nostril=length(vec2((x-.008)*.6,y+.049));
        diffuseColor.rgb*=1.-.82*front*(1.-smoothstep(.002,.005,nostril));
        float dy=y+.072+.004*smoothstep(.008,.026,x);
        float width=1.-smoothstep(.016,.026,x);
        float lip=width*front*(1.-smoothstep(.004,.009,abs(dy)));
        diffuseColor.rgb*=mix(vec3(1.),vec3(.84,.49,.54),lip);
        float opening=.0017+.0035*styleSeed.x;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.007,.009),width*front*(1.-smoothstep(opening*.45,opening*1.3,abs(dy))));
      }
    `,
      );
  };
  return material;
}

// The wraparound lens reflects the horizon across its width. A dielectric
// top layer shifts from the coloured coating toward white at grazing angles.
export const lensReflection = `
  if(abs(facePoint.w-2.)<.25){
    vec3 eye=normalize(vViewPosition);
    vec3 ray=transformDirectionByInverseViewMatrix(reflect(-eye,normal),viewMatrix);
    vec3 cloud=reflectedSky(ray,2.5);
    float horizon=smoothstep(-.08,.12,ray.y);
    vec3 terrain=mix(vec3(.065,.063,.072),vec3(.017,.035,.026),smoothstep(-.52,-.08,ray.y));
    vec3 coat=styleSeed.z<.33 ? vec3(1.,.28,.045) :
              styleSeed.z<.66 ? vec3(.06,.48,1.) : vec3(.07,.81,.67);
    float edge=1.-clamp(dot(normal,eye),0.,1.);
    vec3 tint=mix(coat,vec3(1.),.065+.72*edge*edge);
    vec3 mirror=tint*mix(terrain,cloud,horizon)*1.55;
    float sun=max(0.,dot(ray,normalize(vec3(-20.,15.,14.))));
    mirror+=vec3(1.5,1.35,1.12)*pow(sun,110.)*(1.-min(1.,stageWeather));
    float rim=smoothstep(.071,.096,abs(facePoint.x));
    float coverage=(1.-rim)*smoothstep(.38,.89,vColor.a);
    outgoingLight=mix(outgoingLight,mirror,.95*coverage);
  }
`;
