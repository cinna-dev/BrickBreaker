import { PositionInterface } from '../types/types';
import Position from '../properties/position';

const flares = [{
  offset: -0.99,
  size: 10,
}, {
  offset: -0.98,
  size: 20,
}, {
  offset: -0.96,
  size: 500,
}, {
  offset: -0.92,
  size: 100,
}, {
  offset: -0.86,
  size: 200,
}, {
  offset: -0.70,
  size: 400,
}, {
  offset: -0.38,
  size: 600,
}, {
  offset: -0.15,
  size: 750,
}, {
  offset: 0.15,
  size: 850,
}, {
  offset: 0.32,
  size: 1000,
}, {
  offset: 0.5,
  size: 1250,
}, {
  offset: 1,
  size: 2500,
}, {
  offset: 1.5,
  size: 8000,
}];

class LensFlare {
	position: PositionInterface = new Position();

	draw(ctx: CanvasRenderingContext2D): void {
	  let alpha;
	  flares.forEach((flare) => {
	    const offset = flare;
	    ctx.beginPath();
	    const midPointX = window.innerWidth / 2;
	    const midPointY = window.innerHeight / 2;
	    const flarePosX = ((midPointX - this.position.x) * flare.offset) + midPointX;
	    const flarePosY = ((midPointY - this.position.y) * flare.offset) + midPointY;
	    const flarePosAlphaX = (midPointX - this.position.x) + midPointX;
	    const flarePosAlphaY = (midPointY - this.position.y) + midPointY;
	    const gradient = ctx.createRadialGradient(
	      flarePosX,
	      flarePosY,
	      0,
	      flarePosX,
	      flarePosY,
	      flare.size,
	    );
	    alpha = Math.abs((flarePosAlphaX * flarePosAlphaY) / (midPointX * midPointY) - 1);
	    alpha = Math.min(alpha, 1);
	    gradient.addColorStop(0, ` rgba(255, 255, 187,${alpha * 0.3})`);
	    gradient.addColorStop(0.05, ` rgba(255, 255, 96,${alpha * 0.02})`);
	    gradient.addColorStop(0.2, 'rgba(255, 255, 96, 0)');
	    ctx.fillStyle = gradient;
	    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
	    ctx.closePath();
	  });
	}
}
