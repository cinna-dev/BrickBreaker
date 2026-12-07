import applyMixin from '../mixins/applyMixin';
import type {Constructor} from '../mixins/applyMixin';
import Translatable from '../mixins/translateable';
import Position from './position';
import Vector from './vector';
import { PositionInterface, Coordinates } from '../types/types';


/**
 * @class
 * @classdesc A 2D Position that is being able to be translated in x and y axis
 */

interface ITranslate extends Position {
	translateVector : Vector;
	invertVector: () => void;
	translate: () => void;
	translateBy: (x: number, y: number) => void;
}

class Translate implements ITranslate {
    public translateVector: Vector ;

    /**
	 * AnimatedPosition
	 * @param x - PositionX
	 * @param y - PositionY
	 * @param vector
	 * @return void
	 */
    constructor(...args: any[]) {
      this.translateVector = new Vector(0, 0);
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
const AnimatedPosition = Translatable(Position);

// interface Translate extends Position {}

applyMixin<Translate extends Constructor<{}>, Position extends Constructor<{}> >(Translate, Position);

export default AnimatedPosition;
