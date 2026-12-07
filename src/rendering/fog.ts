import { FogInterface } from '../types/types';

class Fog implements FogInterface {
	ctx: CanvasRenderingContext2D | null;

	radius: number

	color: string

	constructor(ctx: CanvasRenderingContext2D, radius: number, color: string) {
	  this.ctx = ctx;
	  this.radius = radius;
	  this.color = color;
	}

	draw(): void {
	  if (this.ctx) {
	    this.ctx.beginPath();
	    const gradient = this.ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.gradientsize);

	    gradient.addColorStop(0, '#ffff5566');
	    gradient.addColorStop(0.5, '#00cccc11');
	    gradient.addColorStop(1, '#00667711');

	    this.ctx.fillStyle = gradient;
	    this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
	    this.ctx.closePath();
	  }
	}
}

export default Fog;
