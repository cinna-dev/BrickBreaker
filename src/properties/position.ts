import {
  Coordinates, distance, PositionX, PositionY, VectorX, VectorY,
} from '../types/types';

/**
 * @class
 * @classdesc defines a 2D Position
 * @properties
 * a Position of an Entity described by a x and y Position
 */

class Position {
	public x: PositionX;

	public y: PositionY;

	/**
	 * Position
	 * @param x - PositionX
	 * @param y - PositionY
	 */

	constructor(x: PositionX = 0, y: PositionY = 0) {
	  this.x = x;
	  this.y = y;
	}

	public setPosition(coordinates: Coordinates): void

	public setPosition(x: PositionX, y: PositionY): void

	public setPosition(arg1: unknown, arg2?: unknown): void {
	  let coordinates : Coordinates = { x: arg1 as PositionX, y: arg2 as PositionY };

	  if (typeof arg1 === 'object') coordinates = arg1 as Coordinates;

	  this.x = coordinates.x;
	  this.y = coordinates.y;
	}

	/**
	 * @todo figuring out Method overloading in Typescript
	 *
	 * does it even make sense to use it in "strict" mode???
	 */

	public distance(x: VectorX, y: VectorY): distance;

	public distance(coordinates: Coordinates): distance;

	public distance(arg1: unknown, arg2? : unknown): distance {
	  let coordinates: Coordinates = { x: 0, y: 0 };

	  if (typeof arg1 === 'object') coordinates = { ...arg1 as Coordinates };

	  else coordinates = { x: arg1 as number, y: arg2 as number };

	  return [Math.abs(this.x - coordinates.x), Math.abs(this.y - coordinates.y)];
	}

	public equal(position: this | {x: number, y: number}): boolean {
	  return position.x === this.x && position.y === this.y;
	}

	public clone(): this {
	  return { ...this };
	}
}

export default Position;
