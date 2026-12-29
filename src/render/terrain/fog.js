// Match the display RGB of the sky and unlit materials to Three's scene fog.
export const mistColor = 0xbccbd8;
export const mistRGB = `vec3(${mistColor >> 16}.,${(mistColor >> 8) & 255}.,${mistColor & 255}.)/255.`;
export const fogDensity = [0.00018, 0.0016, 0.0032];
export const stormDensity = `weather<1.5?${fogDensity[1]}:${fogDensity[2]}`;

// Keep the roadside fog through the first half optical depth. A thinner
// layer beyond it leaves successive ridges visible through the rain.
// Snow reaches the same opacity at half the distance.
export const terrainFog = `
  float terrainMist(float path,float weather){
    if(weather>.5){
      float farPath=max(0.,path-.5);
      path-=.91*farPath*farPath/(farPath+.55);
    }
    return 1.-exp(-path*path);
  }
`;
