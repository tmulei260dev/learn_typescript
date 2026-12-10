export type Cuboid = {
    length: number;
    width: number;
    height: number;
}


export default function cuboidVolume(cuboid: Cuboid) : number
{
    return cuboid.length * cuboid.width * cuboid.height;
}

