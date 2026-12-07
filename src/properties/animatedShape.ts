import {
  Coordinates, Length, PositionX, PositionY, ShapeInterface,
} from '../types/types';
import AnimatedPosition from './animatedPostion';
import Point from './point';
import Vector from './vector';

/**
 * Animatable Square Shape
 * @class
 * @classdesc Simple 4 Sided Shape made out of Points that has a Position that can be translated
 * @example
 * D ______ C
 *  |      |
 *  |      |
 *  |______|
 * A        B
 *
 * D = x,y
 */

class AnimatedShape extends AnimatedPosition {
	public shapeWidth: Length;

	public shapeHeight: Length;

	public shapeRadius: Length;

	public pointA: Point;

	public pointB: Point;

	public pointC: Point;

	public pointD: Point;

	/**
 * Animated Shape
 * @param x -PositionX
 * @param y -PositionY
 * @param vector
 * @param width
 * @param height
 * @param radius
 */
	constructor(
	  x: PositionX = 0,
	  y: PositionY = 0,
	  vector: Vector = new Vector(),
	  width: Length = 0,
	  height: Length = 0,
	  radius: Length = 0,
	) {
	  super(x, y, vector);

	  this.shapeWidth = width;
	  this.shapeHeight = height;
	  this.shapeRadius = radius;
	  this.pointA = new Point(x, y + height);
	  this.pointB = new Point(x + width, y + height);
	  this.pointC = new Point(x + width, y);
	  this.pointD = new Point(x, y);
	}

	public get a(): Point {
	  return this.pointA;
	}

	public set a(a: Point) {
	  this.pointA = a;
	}

	public get b(): Point {
	  return this.pointB;
	}

	public set b(b: Point) {
	  this.pointB = b;
	}

	public get c(): Point {
	  return this.pointC;
	}

	public set c(c: Point) {
	  this.pointC = c;
	}

	public get d(): Point {
	  return this.pointD;
	}

	public set d(d: Point) {
	  this.pointD = d;
	}

	public get width(): Length {
	  return this.shapeWidth;
	}

	public set width(width: Length) {
	  this.shapeWidth = width;
	}

	public get height(): Length {
	  return this.shapeWidth;
	}

	public set height(height: Length) {
	  this.shapeHeight = height;
	}

	public get radius(): Length {
	  return this.shapeWidth;
	}

	public set radius(radius: Length) {
	  this.shapeRadius = radius;
	}
}

export default AnimatedShape;
