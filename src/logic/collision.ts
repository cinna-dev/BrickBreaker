import { BallInterface } from '../types/types';

class Collision {
  static detect(ball: BallInterface): function {
    return function (brick: BrickInterface):void {
    // if brick does not exist, don't detect collision
      if (!brick.status) return;
      // True if x is bigger than the left side position and  smaller than the right side position /
      const collisionBrickW = this.x >= brick.x && this.x <= brick.x + this.brickW;
      // True if y is bigger than the Bottom side position and smaller than the Top  side position

      const collisionBrickH = this.y >= brick.y && this.y <= brick.y + this.brickH;

      // If true , Ball is inside the Brick
      if (collisionBrickW && collisionBrickH) {
      // by collision invert Ball Movement
        if (brick.collisionBrickWTemp) {
          this.movementY = -this.movementY;
        } else {
          this.movementX = -this.movementX;
        }
        // reduce lifes
        brick.lifes--;
        // add to score
        this.score += brick.lifes == 3 ? 250 : brick.lifes == 2 ? 150 : brick.lifes == 1 ? 100 : 50;
        // and delete the brick if lifes is at 0
        brick.status = brick.lifes == 0 ? 0 : 1;
        // reduce brick count
        if (brick.status == 0) this.brickCount--;
      // assigne the last approach direction
      }
    };
  }
}

export default Collision;
