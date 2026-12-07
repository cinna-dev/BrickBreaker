import Ball from '../entities/ball';
import Brick from '../entities/brick';
import Catcher from '../entities/catcher';
import Light from '../rendering/light';

/**
 * Scene
 * @class
 * @classdesc game scene contains all scene entities
 */
class Scene {
	private _lights: Light[];

	private _bricks: Brick[];

	private _balls: Ball[];

	private _catchers: Catcher[];

	constructor() {
	  this._lights = [];
	  this._bricks = [];
	  this._balls = [];
	  this._catchers = [];
	}

	public get lights(): Light[] {
	  return this._lights;
	}

	private set lights(light: Light[]) {
	  this._lights = light;
	}

	public get bricks(): Brick[] {
	  return this._bricks;
	}

	public set bricks(bricks: Brick[]) {
	  this._bricks = bricks;
	}

	public get balls(): Ball[] {
	  return this._balls;
	}

	private set balls(balls: Ball[]) {
	  this._balls = balls;
	}

	public get catchers(): Catcher[] {
	  return this._catchers;
	}

	private set catchers(catchers: Catcher[]) {
	  this._catchers = catchers;
	}

	public addLight(light: Light): void {
	  this.lights = [...this.lights, light];
	}

	public removeLight(toRemoveLight: Light): void {
	  this.lights = this.lights.filter((light) => light.id !== toRemoveLight.id);
	}

	public addBrick(brick: Brick): void {
	  this.bricks = [...this.bricks, brick];
	}

	public removeBrick(toRemoveBrick: Light): void {
	  this.bricks = this.bricks.filter((brick) => brick.id !== toRemoveBrick.id);
	}
}

export default Scene;
