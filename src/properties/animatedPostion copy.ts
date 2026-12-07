import Translatable from '../mixins/translateable';
import { PositionX, PositionY } from '../types/types';
import Position from './position';
import Vector from './vector';

/**
 * @class
 * @classdesc A 2D Position that is being able to be translated in x and y axis
 */

class AnimatedPosition extends Position {
	public translateVector: Vector;

	/**
	 * AnimatedPosition
	 * @param x - PositionX
	 * @param y - PositionY
	 * @param vector
	 * @return void
	 */

	constructor(x: PositionX, y: PositionY, vector: Vector) {
	  super(x, y);
	  this.translateVector = vector;
	}

	public get vector(): Vector {
	  return this.translateVector;
	}

	public set vector(vector: Vector) {
	  this.translateVector = vector;
	}

	public invertVector(): void {
	  this.vector.x *= -1;
	  this.vector.y *= -1;
	}

	public translate(): void {
	  this.x += this.vector.x;
	  this.y += this.vector.y;
	}

	public translateBy(x: number, y: number): void {
	  this.x += x;
	  this.y += y;
	}
}

export default AnimatedPosition;
