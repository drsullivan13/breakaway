// Build the optical detail once and stamp it across the team atlas. The
// relief source is shared with the tangent-space normal map in High.
export function knitLayer(normals) {
  const sheet = document.createElement("canvas");
  sheet.width = 512;
  sheet.height = 256;
  const c = sheet.getContext("2d");
  const pixels = c.createImageData(512, 256),
    rgba = pixels.data;
  const data = normals.image.data;
  let seed = 493;
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 512; x++) {
      const i = (y * 512 + x) * 4;
      seed = (Math.imul(seed, 1664525) + 1013904223) | 0;
      const grain = ((seed >>> 24) - 128) / 128;
      // Recesses keep a soft shadow even on the unlit side of the rider.
      const fold =
        (data[i + 1] - 128) * 0.88 +
        (data[i] - 128) * 0.25 -
        (255 - data[i + 2]) * 0.55;
      const mesh = Math.abs(x - 256) > 94 && Math.abs(x - 256) < 157;
      const vent = mesh && (x + ((y >> 1) & 1)) % 3 === 0 && y % 2 === 0;
      const shade =
        fold + grain * 10 + ((x + y) % 3 === 0 ? 5 : -2) - (vent ? 35 : 0);
      rgba[i] = shade > 0 ? 255 : 10;
      rgba[i + 1] = shade > 0 ? 253 : 16;
      rgba[i + 2] = shade > 0 ? 242 : 34;
      rgba[i + 3] = Math.min(88, Math.abs(shade));
    }
  c.putImageData(pixels, 0, 0);
  // Bake broad contact shadows once into the common panel. The centre
  // stays bright under the wordmark and the pockets sit proud of the waist.
  function occlusion(x, y, width, height, opacity) {
    c.save();
    c.translate(x, y);
    c.scale(width, height);
    const shade = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    shade.addColorStop(0, "#050b20");
    shade.addColorStop(1, "#050b2000");
    c.fillStyle = shade;
    c.globalAlpha = opacity;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  }
  occlusion(256, 3, 74, 51, 0.53);
  occlusion(256, 51, 16, 63, 0.39);
  // Tension ridges radiate from the collar over the shoulder blades.
  // Bake them under the same mip chain as the print for distant riders.
  for (const side of [-1, 1]) {
    c.save();
    c.translate(256 + side * 57, 41);
    c.rotate(side * .55);
    const ridge = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    ridge.addColorStop(0, "#fffceb55");
    ridge.addColorStop(1, "#fffceb00");
    c.scale(48, 19);
    c.fillStyle = ridge;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
    occlusion(256 + side * 75, 65, 43, 13, .25);
  }
  occlusion(256, 252, 134, 24, 0.45);
  for (const s of [-1, 1]) {
    occlusion(256 + s * 117, 83, 49, 97, 0.52);
    occlusion(256 + s * 77, 143, 39, 23, 0.33);
  }
  // Bake the soft creases where the back panel pulls towards the side
  // seams. Fade both ends so they blend into the existing knit relief.
  for (const side of [-1, 1]) {
    for (const [y, slope, width] of [[63, .42, 45], [132, -.29, 39], [153, -.19, 56]]) {
      c.save();
      c.translate(256 + side * 99, y);
      c.rotate(side * slope);
      c.scale(width, 6);
      const fold = c.createRadialGradient(0, 0, 0, 0, 0, 1);
      fold.addColorStop(0, "#08132969");
      fold.addColorStop(.52, "#08132926");
      fold.addColorStop(1, "#08132900");
      c.fillStyle = fold;
      c.fillRect(-1, -1, 2, 2);
      c.restore();
    }
  }
  // Paired flatlock stitching follows the shoulder and pocket patterns.
  function seam() {
    c.lineWidth = 3;
    c.strokeStyle = "#08132946";
    c.stroke();
    c.save();
    c.translate(0, -1.3);
    c.strokeStyle = "#ffffffe0";
    c.lineWidth = 0.75;
    c.setLineDash([1.6, 1.2]);
    c.stroke();
    c.restore();
  }
  for (const sign of [-1, 1]) {
    c.beginPath();
    c.moveTo(256 + sign * 34, 0);
    c.quadraticCurveTo(256 + sign * 52, 50, 256 + sign * 106, 72);
    c.lineTo(256 + sign * 106, 255);
    seam();
  }
  for (const x of [151, 221, 291]) {
    c.beginPath();
    c.moveTo(x, 169);
    c.quadraticCurveTo(x + 35, 176, x + 70, 169);
    seam();
  }
  // Shadows beneath the two pinned race numbers and elastic hem.
  for (const x of [186, 262]) {
    c.fillStyle = "#0c0d2045";
    c.shadowBlur = 5;
    c.shadowColor = "#040a1ed9";
    c.fillRect(x, 185, 64, 46);
  }
  c.shadowBlur = 0;
  for (const y of [12, 237, 251]) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(512, y);
    seam();
  }
  return sheet;
}

// Fictional partners and a separate icon per kit pattern, sized to read
// from the chase camera. The print is shaded with the surrounding yarn.
const partners = [
  "MONTCIEL",
  "ALTIVEL",
  "PYRAL",
  "ÉTOILE",
  "MÉRIDIEN",
  "ORIAL",
  "COTE 9",
  "ALPORA",
  "VELOIX",
  "SUD 64",
  "PENTES",
];
export function insignia(c, i, ink, trim, onTrim) {
  c.save();
  c.fillStyle = ink;
  c.textAlign = "center";
  c.font = "italic 900 17px Arial";
  // Keep the partner below the shoulder band. The crest is printed on
  // the contrast colour for striped and dotted jerseys.
  c.fillText(partners[i % partners.length], 256, i % 4 === 3 ? 76 : 72, 99);
  const crest = i % 4 >= 2 ? onTrim : ink;
  c.fillStyle = crest;
  c.translate(256, 35);
  c.transform(1, 0, -0.32, 1, 0, 0);
  if (i % 3 === 0) {
    for (let j = -1; j <= 1; j++) {
      const h = 20 - Math.abs(j) * 7;
      c.fillRect(j * 13 - 5, -h / 2, 10, h);
    }
  } else if (i % 3 === 1) {
    c.lineWidth = 5;
    c.strokeStyle = crest;
    for (const x of [-7, 7]) {
      c.beginPath();
      c.arc(x, 0, 8, 0, 2 * Math.PI);
      c.stroke();
    }
  } else {
    c.beginPath();
    c.moveTo(-21, 8);
    c.lineTo(-6, -10);
    c.lineTo(1, -1);
    c.lineTo(9, -12);
    c.lineTo(21, 8);
    c.lineTo(11, 8);
    c.lineTo(7, 0);
    c.lineTo(1, 8);
    c.lineTo(-6, 0);
    c.lineTo(-12, 8);
    c.fill();
  }
  c.restore();
  c.save();
  c.fillStyle = ink;
  c.font = "900 10px Arial";
  c.textAlign = "center";
  for (const sign of [-1, 1]) {
    const x = 256 + sign * 77;
    c.fillStyle = ink;
    c.fillRect(x - 13, 64, 26, 2);
    if (i % 4 === 3) c.fillStyle = onTrim;
    c.fillText(
      sign > 0 ? "FR" : String(i + 1).padStart(2, "0"),
      x,
      i % 4 === 3 ? 55 : 60,
    );
  }
  // Short reflective strips below each pocket.
  for (const x of [210, 302]) {
    c.fillStyle = trim;
    c.fillRect(x - 19, 240, 38, 8);
    c.fillStyle = "#ecf1f3";
    c.fillRect(x - 16, 242, 32, 3);
  }
  c.restore();
}

// Add a grazing-angle fabric response without extra passes or samples.
// Wrap the atlas hook so instance IDs continue to select the right team.
export function fabricFinish(material, climate) {
  const atlas = material.onBeforeCompile;
  const key = material.customProgramCacheKey();
  material.customProgramCacheKey = () => key + "-yarn";
  material.onBeforeCompile = (shader, renderer) => {
    atlas.call(material, shader, renderer);
    shader.uniforms.fabricWeather = climate;
    // The standard jersey has its own local UVs before team atlas packing.
    // Calendered shoulder panels catch a tighter glint than vented sides.
    // Interpolate the finish, retaining the same texture budget on mobile.
    if (material.isMeshStandardMaterial) {
      shader.vertexShader = "varying float shoulderFinish;\n" +
        shader.vertexShader.replace("#include <uv_vertex>", `
          #include <uv_vertex>
          shoulderFinish = smoothstep(.54,.85,uv.y) *
            (1.-smoothstep(.16,.30,abs(uv.x-.5)));`);
      shader.fragmentShader = "varying float shoulderFinish;\n" +
        shader.fragmentShader.replace("#include <roughnessmap_fragment>", `
          #include <roughnessmap_fragment>
          roughnessFactor -= .27*shoulderFinish + .105*step(.5,fabricWeather);`);
    }
    shader.fragmentShader =
      "uniform float fabricWeather;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      float facing = clamp(dot(normal,normalize(vViewPosition)),0.,1.);
      float edge = 1.-facing;
      float rain = step(.5,fabricWeather);
      float nap = edge*edge*(.78+.22*edge);
      // Keep the printed ink in the diffuse term. Skylight opens up the
      // shoulders even when the rider is turned away from the key light.
      vec3 fabricN=transformDirectionByInverseViewMatrix(normal,viewMatrix);
      float skyView=clamp(.48+.52*fabricN.y,0.,1.);
      vec3 fill=mix(vec3(.35,.27,.24),vec3(.93,1.,1.),skyView);
      // Reflected sky is broad along the shoulder, with a dark return
      // under the arm. Keep this independent of the printed team colours.
      float loft=skyView*skyView;
      outgoingLight*=.71+.40*loft;
      outgoingLight=outgoingLight*(1.18-.14*rain)
        +diffuseColor.rgb*fill*(.17+.06*rain);
      // Compress only the brightest fibres so light team colours retain folds.
      outgoingLight/=1.+.42*max(outgoingLight-vec3(.63),vec3(0.));
      // Grazing light glances off the knit. The hem underneath the
      // pockets faces the ground and gets very little of this sheen.
      vec3 fuzz=mix(vec3(.81,.91,1.),diffuseColor.rgb,.52);
      outgoingLight+=fuzz*nap*skyView*(.15+.085*rain);
      #include <opaque_fragment>
      `,
      );
  };
}

// The arms and legs are indexed tubes. Leg rings under the shorts and
// socks must retain their cloth response even on red or tan team kits.
export function limbFinish(mesh, climate) {
  const mat = mesh.material;
  const band = mesh.geometry.userData.bareBand;
  const region = band
    ? `int row=(gl_VertexID / ${band.sides}) % ${band.rows};
     bare=float(row>=${band.first} && row<=${band.last});`
    : "bare=1.;";
  mat.customProgramCacheKey = () => "rider-skin" + region;
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.riderWeather = climate;
    shader.vertexShader =
      "varying float bare;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n" + region,
      );
    shader.fragmentShader =
      "varying float bare; uniform float riderWeather;\n" +
      shader.fragmentShader
        .replace(
          "#include <lights_phong_fragment>",
          `
        #include <lights_phong_fragment>
        float wetSkin=step(.5,riderWeather);
        material.specularColor=mix(material.specularColor,vec3(.043,.039,.035)+wetSkin*.048,bare);
        material.specularShininess=mix(material.specularShininess,29.+wetSkin*22.,bare);
      `,
        )
        .replace(
          "#include <opaque_fragment>",
          `
        vec3 worldN=transformDirectionByInverseViewMatrix(normal,viewMatrix);
        float edge=1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.);
        float rim=edge*edge;
        float sky=.5+.5*worldN.y;
        float sunFacing=dot(worldN,vec3(-.69,.52,.49));
        float wrap=1.-abs(sunFacing);
        // Warm reflected light at the transition to shadow and cooler
        // reflected skylight over curved, upward-facing skin.
        vec3 skin=outgoingLight*mix(vec3(.49,.41,.39),vec3(1.17,1.19,1.22),sky);
        skin*=.86+.19*max(0.,sunFacing);
        // A shallow backlit edge transmits more warm light than the
        // centre of a limb. Keep it weak under an overcast sky.
        float thin=rim*max(0.,-sunFacing);
        skin+=diffuseColor.rgb*vec3(.2,.073,.038)*(wrap*wrap+1.9*thin)*(1.-.72*wetSkin);
        skin+=vec3(.13,.15,.19)*rim*(.22+.78*sky)*(.57+.43*wetSkin);
        outgoingLight=mix(outgoingLight+vec3(.046,.054,.071)*rim*sky,skin,bare);
        #include <opaque_fragment>
      `,
        );
  };
}
