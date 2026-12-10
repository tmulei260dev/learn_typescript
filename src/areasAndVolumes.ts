import cuboidVolume from "./volume.js";
import { squareArea, rectangleArea, circleArea } from "./area.js";

import { type Square, type Rectangle, type Circle } from "./area.js"; 
import { type Cuboid } from "./volume.js";

let cuboid_1: Cuboid = {length: 6.0, width: 8.0, height: 10.0};
let cuboid_1_volume: number = cuboidVolume(cuboid_1);

console.log(`Cuboid volumne: ${cuboid_1_volume}cm\u00b3`);

