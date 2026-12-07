import applyMixins from '../mixins/applyMixin';
import type {Constructor} from '../mixins/applyMixin';
import {
  Coordinates, distance, PositionX, VectorX, VectorY,
} from '../types/types';
import AnimatedPosition from './animatedPostion';
import Position from './position';
import Vector from './vector';

/**
 * Point
 * @class
 * @classdesc describets a Pont af a Shape
 */

// class Point extends AnimatedPosition {
class Point {

  /**
	 * Point
	 * @param x -PositionX
	 * @param y -PositionY
	 * @param vector -Vector
	 */

  // constructor() {}

  // constructor(x: PositionX = 0, y: PositionX = 0, vector: Vector = new Vector()) {
  // this.position =
  //   super(x, y, vector);
  // }

  // public equal(point: this): boolean {
  //   return point.x === this.x && point.y === this.y;
  // }
}

// interface Point extends AnimatedPosition;

// applyMixins(Point, [AnimatedPosition]);

applyMixins<Point extends Constructor, Position extends Constructor<{
	x: PositionX, y: PositionY, // translateVector: Vector
}>>(Point, Position);

export default Point;

const point = new Point(12, 13, new Vector(12, 12));

const animPos = new AnimatedPosition(12, 13);
animPos.translateVector = new Vector(0, 0);
