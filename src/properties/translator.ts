import { PositionInterface } from '../types/types';
import Shape from './shape';
import Vector from './vector';

class animatedShape extends Shape {
	public translateVector: Vector;

	constructor(
	  width = 0,
	  height = 0,
	  radius = 0,
	  a = { x: 0, y: 0 },
	  b = { x: 0, y: 0 },
	  c = { x: 0, y: 0 },
	  d = { x: 0, y: 0 },
	  vector: Vector = new Vector(),
	) {
	  super(width, height, radius, a, b, c, d);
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
	  this.a.x += this.vector.x;
	  this.a.y += this.vector.y;
	  this.b.x += this.vector.x;
	  this.b.y += this.vector.y;
	  this.c.x += this.vector.x;
	  this.c.y += this.vector.y;
	  this.d.x += this.vector.x;
	  this.d.y += this.vector.y;
	}
}

export default animatedShape;
