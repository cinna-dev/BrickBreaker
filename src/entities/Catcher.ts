import Position from '../properties/position';
import {
  Color, Length, PositionX, PositionY,
} from '../types/types';
import Main from '../main';
import AnimatedShape from '../properties/AnimatedShape';
import Vector from '../properties/vector';

class Catcher extends AnimatedShape {
  // shape: Shape = new Shape();

	color: Color;

	constructor(
	  x: PositionX, y: PositionY, width: Length, height: Length, vector: Vector, color: string,
	) {
	  super(x, y, width, height, vector);

	  this.color = color;
	}

	// draw(ctx: CanvasRenderingContext2D): void {
	draw(): void {
	  const { ctx } = Main.render;

	  if (!ctx) return;

	  ctx.rect(
	    this.x,
	    this.y,
	    this.width,
	    this.height,
	  );
	  ctx.fillStyle = this.color;
	  ctx.strokeStyle = this.color;
	  ctx.fill();
	  ctx.closePath();
	  catcher = {
	    x: this.catcherX,
	    y: this.canvas.height - this.catcherH,
	    x2: this.catcherX + this.catcherW,
	    y2: this.canvas.height,
	  };
	  if (this.shading) {
	    let alpha;
	    let alpha2;
	    const offset = 4;
	    const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.dist);
	    const gradient2 = ctx.createRadialGradient(
	      this.x, this.y, 0, this.x, this.y, this.canvas.width + this.canvas.height,
	    );
	    gradient.addColorStop(0, 'rgba(255, 255, 255, 1');
	    gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
	    gradient2.addColorStop(0, 'rgba(0, 0, 0, 0)');
	    gradient2.addColorStop(1, 'rgba(0, 0, 0, 1)');
	    this.ctx.beginPath();

	    // left Poly
	    if (this.x - this.catcher.x < 0) {
	      alpha = 1 - (Math.abs(this.x - this.catcher.x) / this.dist);
	      alpha2 = 1 - (Math.abs(this.y - (this.catcher.y - this.catcherH / 2)) / this.dist);
	      alpha *= alpha2;
	      alpha = Math.min(alpha, 1);
	      gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
	      gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
	      this.ctx.fillStyle = gradient;
	    } else {
	      alpha = this.catcher.x / this.x;
	      alpha = Math.min(alpha, 1);
	      gradient2.addColorStop(1, `rgba(0, 0, 0, ${alpha})`);
	      this.ctx.fillStyle = gradient2;
	    }
	    this.ctx.moveTo(this.catcher.x, this.catcher.y);
	    this.ctx.lineTo((this.catcher.x + offset), (this.catcher.y + offset));
	    this.ctx.lineTo((this.catcher.x + offset), (this.catcher.y2 - offset));
	    this.ctx.lineTo(this.catcher.x, (this.catcher.y2));
	    this.ctx.stroke();
	    this.ctx.fill();
	    this.ctx.closePath();

	    // bottom Poly//
	    this.ctx.beginPath();
	    if (this.y - this.catcher.y2 > 0) {
	      alpha = 1 - (Math.abs(this.y - this.catcher.y2) / this.dist);
	      alpha2 = 1 - (Math.abs(this.x - (this.catcher.x + this.catcherW / 2)) / this.dist);
	      alpha *= alpha2;
	      alpha = Math.min(alpha, 1);
	      gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
	      this.ctx.fillStyle = gradient;
	    } else {
	      alpha = this.catcher.y / this.y;
	      alpha = Math.min(alpha, 1);
	      gradient2.addColorStop(1, `rgba(0, 0, 0, ${alpha})`);
	      this.ctx.fillStyle = gradient2;
	    }
	    this.ctx.moveTo(this.catcher.x, this.catcher.y2);
	    this.ctx.lineTo((this.catcher.x + offset), (this.catcher.y2 - offset));
	    this.ctx.lineTo((this.catcher.x2 - offset), (this.catcher.y2 - offset));
	    this.ctx.lineTo((this.catcher.x2), (this.catcher.y2));
	    this.ctx.stroke();
	    this.ctx.fill();
	    this.ctx.closePath();
	    this.ctx.beginPath();

	    // right Poly
	    if (this.x - this.catcher.x2 > 0) {
	      alpha = 1 - (Math.abs(this.x - this.catcher.x2) / this.dist);
	      alpha2 = 1 - (Math.abs(this.y - (this.catcher.y + this.catcherH / 2)) / this.dist);
	      alpha *= alpha2;
	      alpha = Math.min(alpha, 1);
	      gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
	      this.ctx.fillStyle = gradient;
	    } else {
	      alpha = this.catcher.x2 / this.x;
	      alpha = Math.min(alpha, 1);
	      gradient2.addColorStop(1, `rgba(0, 0, 0, ${alpha})`);
	      this.ctx.fillStyle = gradient2;
	    }
	    this.ctx.moveTo(this.catcher.x2, this.catcher.y2);
	    this.ctx.lineTo((this.catcher.x2 - offset), (this.catcher.y2 - offset));
	    this.ctx.lineTo((this.catcher.x2 - offset), (this.catcher.y + offset));
	    this.ctx.lineTo((this.catcher.x2), (this.catcher.y));
	    this.ctx.stroke();
	    this.ctx.fill();
	    this.ctx.closePath();
	    this.ctx.beginPath();

	    // top Poly
	    if (this.y - this.catcher.y - this.catcherH < 0) {
	      alpha = 1 - (Math.abs(this.y - this.catcher.y - this.catcherH) / this.dist);
	      alpha2 = 1 - (Math.abs(this.x - (this.catcher.x + this.catcherW / 2)) / this.dist);
	      alpha *= alpha2;
	      alpha = Math.min(alpha, 1);
	      gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
	      this.ctx.fillStyle = gradient;
	    } else {
	      alpha = this.catcher.y2 / this.x;
	      alpha = Math.min(alpha, 1);
	      gradient2.addColorStop(1, `rgba(0, 0, 0, ${alpha})`);
	      this.ctx.fillStyle = gradient2;
	    }
	    this.ctx.moveTo(this.catcher.x2, this.catcher.y);
	    this.ctx.lineTo((this.catcher.x2 - offset), (this.catcher.y + offset));
	    this.ctx.lineTo((this.catcher.x + offset), (this.catcher.y + offset));
	    this.ctx.lineTo((this.catcher.x), (this.catcher.y));
	    this.ctx.stroke();
	    this.ctx.fill();
	    this.ctx.closePath();
	  }
	}
}

export default Catcher;

// .ctx.fillStyle = '#00CC00';
