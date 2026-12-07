import {
  AnimationInterface, PositionInterface, Vector,
} from '../types/types';

class Animation implements AnimationInterface {
	animationVector: Vector = { x: 0, y: 0 };

	positionContext: PositionInterface

	constructor(position: PositionInterface) {
	  this.positionContext = position;
	}

	get vector(): Vector {
	  return this.animationVector;
	}

	set vector(vector: Vector) {
	  this.animationVector = vector;
	}

	get position(): PositionInterface {
	  return this.positionContext;
	}

	set position(position: PositionInterface) {
	  this.positionContext = position;
	}

	animate(): void {
	  this.position.x = this.vector.x;
	  this.position.y = this.vector.y;
	}
}

export default Animation;
