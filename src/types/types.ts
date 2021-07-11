export interface SettingsInterface {
	shadows: boolean;
	shadowsCatcher: boolean;
	shading: boolean;
	fog: boolean;
	fps: number;
	music: boolean;
	lensFlare: boolean;
	slowMo: boolean;
	paused: boolean
}

export interface AccountInterface {
	accountName: string;
	firstName: string;
	lastName: string;
	email: string;
	passWord: string;
	highScore: number | null;
	id: string;
	isLoggedIn: boolean;
	settings: SettingsInterface;
}

export interface BallInterface {
	radius: number;
}

export interface PositionInterface {
	x: number;
	y: number;
}

export interface CatcherInterface {
	position: PositionInterface;
}

export interface BackgroundInterface {
	ctx: CanvasRenderingContext2D;
	position: PositionInterface;
	radius: number;
}

export interface Playerinterface {

}
