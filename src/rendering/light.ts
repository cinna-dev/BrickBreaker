import { v4 as uuid } from 'uuid';
import AnimatedPosition from '../properties/animatedPostion';
import Vector from '../properties/vector';
import Color from '../shaders/color';
import { Length, PositionX, PositionY } from '../types/types';

/**
 * Light
 * @class
 * @classdesc translatable light source
 */
class Light extends AnimatedPosition {
	public color: Color;

	public range: Length;

	private _id: string;

	constructor(x: PositionX, y: PositionY, color: Color, range: Length, vector: Vector) {
	  super(x, y, vector);
	  this.color = color;
	  this.range = range;
	  this._id = uuid();
	}

	public get id(): string {
	  return this._id;
	}

	private set id(id: string) {
	  this._id = id;
	}
}

export default Light;
