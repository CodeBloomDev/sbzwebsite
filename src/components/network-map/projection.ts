// Must match src/assets/world-map.svg: Miller projection, 169 W to 191 E and 84 N to 56 S.
const west = -169;
const miller = (latitude: number) =>
  (225 / Math.PI) * Math.log(Math.tan(Math.PI / 4 + (latitude * Math.PI) / 450));

export const mapWidth = 360;
export const mapHeight = +(miller(84) - miller(-56)).toFixed(1);

/** Position on the map, in units of mapWidth and mapHeight. North is up. */
export function project(latitude: number, longitude: number) {
  // Rounded so the server and the browser always print the same number.
  return { x: longitude - west, y: +(miller(84) - miller(latitude)).toFixed(1) };
}
