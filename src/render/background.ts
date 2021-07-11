import Position from '../properties/position';
import { BackgroundInterface, PositionInterface } from '../types/types';

type GradientColors: Array



class Background implements BackgroundInterface {
	ctx: CanvasRenderingContext2D;

	position: PositionInterface = new Position();

	radius: number;

	gradientColors: [] 

	constructor(ctx: CanvasRenderingContext2D, radius:number) {
	  this.ctx = ctx;
	  this.radius = radius;
	}

	draw(): void {
	  this.ctx.beginPath();
	  const canvasGradient = this.ctx.createRadialGradient(
	    this.position.x,
	    this.position.y,
	    0,
	    this.position.x,
	    this.position.y,
	    this.radius,
	  );

	  canvasGradient.addColorStop(0, '#ffff55');
	  canvasGradient.addColorStop(0.5, '#00cccc');
	  canvasGradient.addColorStop(1, '#005566');

	  this.ctx.fillStyle = canvasGradient;
	  this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
	  this.ctx.closePath();
	}
}

export default Background;
