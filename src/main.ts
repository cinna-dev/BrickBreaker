import Render from './rendering/render';
import Ball from './entities/ball';
import Grid from './entities/grid';
import Audio from './audio/audio';
import Player from './entities/player';
import Control from './logic/control';
import Scene from './logic/scene';
import { GameOptions } from './types/types';
import UI from './ui/ui';

class Main {
	static logic = null;

	public static render: Render = new Render();

	public static scene: Scene;

	public static ui: UI = new UI();

	static startGame(options: GameOptions): void {
	  this.scene = new Scene();
	  const grid = new Grid(80, 12, 3);
	  this.scene.bricks = grid.getBricks();
	  Control.init();

	  const player: Player = new Player(4);
	  Audio.playMusic();

	  const ball: Ball = new Ball(0, 0, 12, '#cccc11');

	  this.render.items = [];

	  this.render.start();
	}

	static endGame(): void {
	  this.render.stop();
	}
}

export default Main;
