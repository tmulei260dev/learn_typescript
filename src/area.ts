
export function squareArea(side: number) : number
{
    return side ** 2;
}

export function rectangleArea(length: number, width: number) : number 
{
    return length * width;
}

export function circleArea(radius: number) : number
{
    return (22.0 / 7.0) * radius ** 2;
}

export type Square = {
    side: number;
}

export type Rectangle = {
    length: number;
    width: number;
}

export type Circle = {
    radius: number;
}


