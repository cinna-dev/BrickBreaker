import { BallInterface, PositionInterface } from '../types/types';
import Position from '../properties/position';

class Ball implements BallInterface {
	radius: number;

	ctx: CanvasRenderingContext2D | null;

	position: PositionInterface = new Position();

	constructor(radius: number, ctx: CanvasRenderingContext2D) {
	  this.radius = radius;
	  this.ctx = ctx;
	}

	draw(): void {
	  if (this.ctx) {
	    this.ctx.beginPath();
	    this.ctx.arc(this.position.x, this.position.y, this.radius, 0, Math.PI * 2);
	    this.ctx.fillStyle = '#ffffcc';
	    this.ctx.fill();
	    this.ctx.closePath();
	  }
	}
}

export default Ball;
