export type PositionX = number;
export type PositionY = number;
export type VectorX = number;
export type VectorY = number;
export type Length = number;
export type Color = string;
export type ColorValues = {
	r: number;
	g: number;
	b: number;
	a: number
};
// export type ColorValue = string;

export type Coordinates = { x: PositionX, y: PositionY};
export type distance = [VectorX, VectorY];

export type GameOptions = {
	players: number;
	bricks: number;
	balls: number
	mode: 'one player' | 'two players';
}

export type Constructor<T> = new(...args: any[]) => T;

export interface SettingsInterface {
	graphicsShadows: boolean;
	graphicsShadowsCatcher: boolean;
	graphicsShading: boolean;
	graphicsFog: boolean;
	graphicsFps: number;
	graphicsMusic: boolean;
	graphicsLensFlare: boolean;
	graphicsSlowMo: boolean;
	gamePaused: boolean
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

export interface PositionInterface {
	x: number;
	y: number;
}

export type DrawContext = {
	ctx: CanvasRenderingContext2D,
	ballPosition: PositionInterface,
}

export type Vertex = {
	x: number,
	y: number,
}

export interface ShapeInterface {
	width: number;
	height: number;
	radius: number;
	a: Vertex;
	b: Vertex;
	c: Vertex;
	d: Vertex;
}

export type Vector = {
	x: number,
  y: number
}

export interface AnimationInterface {
	animationVector: Vector;
	positionContext: PositionInterface
	animate: () => void;
}

export interface BallInterface {
	shape: ShapeInterface;
  pos: PositionInterface;
	anim: AnimationInterface;
	color: string;
	draw: (drawContext: DrawContext) => void;
}

// export interface BrickInterface {
//   private _color: string;
// 	private _lives: number;
// 	private _shape: ShapeInterface;
//   private _position: PositionInterface;
// 	getLivesColor: () => string;
// 	draw: (drawContext: DrawContext) => void;
// }

export type Ball = {
	shape: ShapeInterface;
  position: PositionInterface;
	anim: AnimationInterface;
	color: string;
	draw: (ctx:CanvasRenderingContext2D | null) => void;
}

export interface CatcherInterface {
	position: PositionInterface;
	draw: (ctx:CanvasRenderingContext2D | null) => void;
}

export interface BackgroundInterface {
	position: PositionInterface;
	shape: ShapeInterface;
}

export interface FogInterface {
	ctx: CanvasRenderingContext2D;
	radius: number;
}

export type RenderItems = [BallInterface?, CatcherInterface?];

export interface RenderInterface {
  canvas: HTMLCanvasElement;
	context: CanvasRenderingContext2D | null;
	startTime: number | undefined;
	running: boolean;
	renderItems: RenderItems;
}

export type ShaderBrickRenderProp ={
	ctx: CanvasRenderingContext2D,
  position: PositionInterface,
  shape: ShapeInterface,
  lightPosition: PositionInterface
}

export interface MainInterface {
  logic: null;
	render: RenderInterface;
}

export interface Playerinterface {

}
