import Vector from '../properties/vector';
import type { PositionX, PositionY } from '../types/types';

type Constructor<T> = new(...args: any[]) => T ;
/**
 * Translatable
 * @param Base - Class
 * @returns - Class
 * mixin extends a class with PositionX , PositionY Type properties
 * to be able to be translatable via a Vector
 */
function Translatable<T extends Constructor<{
	x: PositionX, y: PositionY, // translateVector: Vector
}>>(Base: T): T {
  return class Translate extends Base {
    translateVector: Vector ;

    /**
	 * AnimatedPosition
	 * @param x - PositionX
	 * @param y - PositionY
	 * @param vector
	 * @return void
	 */
    constructor(...args: any[]) {
      super(...args);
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
  };
}

export default Translatable;
