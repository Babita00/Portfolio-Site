import { SRGBColorSpace, type Texture } from 'three';

/** Screenshots are sRGB images viewed at an angle: mark the colour space and sharpen oblique sampling. */
export function prepareScreenshots(loaded: Texture | Texture[]) {
  const textures = Array.isArray(loaded) ? loaded : [loaded];
  textures.forEach((texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 8;
  });
}
