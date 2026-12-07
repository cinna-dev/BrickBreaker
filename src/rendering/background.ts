import Position from '../properties/position';
import Shape from '../properties/shape';
import { BackgroundInterface, PositionInterface, ShapeInterface } from '../types/types';

type GradientColors = [{offset: number, color: string}];

class Background implements BackgroundInterface {
	position: PositionInterface = new Position();

	shape: ShapeInterface = new Shape();

	gradientColors: []

	constructor(x: number, y: number, radius: number) {
	  this.position.x = x;
	  this.position.y = y;
	  this.shape.radius = radius;
	}

	draw(ctx: CanvasRenderingContext2D): void {
	  ctx.beginPath();
	  const canvasGradient = ctx.createRadialGradient(
	    this.position.x,
	    this.position.y,
	    0,
	    this.position.x,
	    this.position.y,
	    this.shape.radius,
	  );

	  canvasGradient.addColorStop(0, '#ffff55');
	  canvasGradient.addColorStop(0.5, '#00cccc');
	  canvasGradient.addColorStop(1, '#005566');

	  ctx.fillStyle = canvasGradient;
	  ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	  ctx.closePath();
	}
}

export default Background;
