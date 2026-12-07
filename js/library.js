class Game {
    constructor() {
        this.canvas = document.createElement('canvas')
        this.ctx = this.canvas.getContext('2d') //The getContext() method returns an object that provides methods and properties for drawing on the canvas.
        this.ballR = 10
        //Ball Position
        this.x = this.canvas.width / 2
        this.y = this.canvas.height / 2 + 90
        //Ball Direction
        this.movementX = 6
        this.movementY = -6
        //Catcher Dimensions

        // Key Boolean
        this.rightKey = false
        this.leftKey = false
        //Bricks Grid
        this.brickRows = 5
        this.brickCol = 9
        this.brickCount = this.brickRows * this.brickCol;
        //Brick Dimensions
        this.brickW = ((this.canvas.width / this.brickCol) / 100) * 75
        this.brickOffset = (this.canvas.width - (this.brickW * this.brickCol)) / (this.brickCol + 1)
        this.brickH = 30
        this.brickOffsetLeft = this.brickOffset
        this.brickPadding = this.brickOffset
        this.brickOffsetTop = 80
        this.bricks;
        //catcher 
        this.catcherH = 15
        this.catcherW = 30 // this.canvas.width/8 //this.brickW * 1.5
        this.catcherX = (this.canvas.width - this.catcherW) / 2
        this.catcherY = this.canvas.height
        this.catcherX2 = this.catcherX + this.catcherW
        this.catcherY2 = this.canvas.height
        this.catcher;
        //Accoun Data
        this.accountName;
        this.firstName;
        this.lastName;
        this.email;
        this.passWord;
        this.highScore;
        this.id;
        this.logedIn = false;
        //misc
        this.gradientsize = 1100;
        this.playerLifes = 6;
        this.pausedGame = false;
        this.shadows = false;
        this.shadowsCatcher = false;
        this.shading = false;
        this.intervalId;


    }

    createCanvas() {
        const canvases = Array.from(document.getElementsByTagName('canvas'))
        if (canvases.length > 0) {
            canvases.forEach(canvas => {
                canvas.remove();
            })

        }
        this.canvas = document.createElement('canvas')
        this.canvas.id = 'canvas'
        document.body.appendChild(this.canvas)
        /*  document.getElementById('canvas').style.top = 0
         document.getElementById('canvas').style.position = 'absolute'
         document.getElementById('canvas').style.zIndex - 10; */
        this.ctx = this.canvas.getContext('2d')
    }

    drawCanvas(x = window.innerWidth, y = window.innerHeight) {
        this.ctx.canvas.width = x // 100 * 99
        this.ctx.canvas.height = y - 56 // 100 * 88
        this.x = this.canvas.width / 2
        this.y = this.canvas.height / 2 + 90
        this.brickW = ((this.canvas.width / this.brickCol) / 100) * 75
        this.brickOffset = (this.canvas.width - (this.brickW * this.brickCol)) / (this.brickCol + 1)
        this.brickOffsetLeft = this.brickOffset
        this.brickPadding = this.brickOffset
        this.catcherW = this.brickW * 2


    }
    randomNumGen(minNum, MaxNum) {
        return Math.floor(Math.random() * MaxNum) + minNum
    }


    createBricks(callback) {
        this.bricks = [];
        this.brickCount = this.brickRows * this.brickCol;
        for (let c = 0; c < this.brickCol; c++) {
            for (let r = 0; r < this.brickRows; r++) {
                this.bricks.push({
                    //push coordinates of the pivot point for each brick
                    x: (c * (this.brickW + this.brickPadding)) + this.brickOffsetLeft,
                    y: (r * (this.brickH + this.brickPadding)) + this.brickOffsetTop,
                    x2: ((c * (this.brickW + this.brickPadding)) + this.brickOffsetLeft) + this.brickW,
                    y2: ((r * (this.brickH + this.brickPadding)) + this.brickOffsetTop) + this.brickH,
                    status: 1,
                    lifes: callback(1, 4)
                });
            }
        }
    }
    drawBall() {

        this.ctx.beginPath(); //The CanvasRenderingContext2D.beginPath() method of the Canvas 2D API starts a new path by emptying the list of sub-paths. Call this method when you want to create a new path.
        this.ctx.arc(this.x, this.y, this.ballR, 0, Math.PI * 2); //void ctx.arc(x, y, radius, startAngle, endAngle [, anticlockwise]);
        this.ctx.fillStyle = "#ffffcc"; //The CanvasRenderingContext2D.fillStyle property of the Canvas 2D API specifies the color, gradient, or pattern to use inside shapes.
        this.ctx.fill() //method of the Canvas 2D API fills the current or given path with the current fillStyle
        this.ctx.closePath() //method of the Canvas 2D API attempts to add a straight line from the current point to the start of the current sub-path. If the shape has already been closed or has only one point, this function does nothing.
        //This method doesn't draw anything to the canvas directly. You can render the path using the stroke() or fill() methods.

    }
    drawBackground() {
        this.ctx.beginPath()
        let gradient = this.ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.gradientsize);

        gradient.addColorStop(0, '#ffff55');
        gradient.addColorStop(.5, '#00cccc');
        gradient.addColorStop(1, '#006677');

        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.ctx.closePath()
    }
    drawcatcher() {
        this.ctx.beginPath();
        this.ctx.rect(this.catcherX, this.canvas.height - this.catcherH, this.catcherW, this.catcherH);
        this.ctx.fillStyle = "#00CC00"
        this.ctx.fill();
        this.ctx.closePath();
        this.catcher = {
            x: this.catcherX,
            y: this.canvas.height - this.catcherH,
            x2: this.catcherX + this.catcherW,
            y2: this.canvas.height
        }
    }

    drawBricks(outOfCanvas) {
        let centerPointX;
        let centerPointY;
        let xVec;
        let yVec;
        let multiplier = 1000
        let obj;
        let gradient;
        let brickColor;
        let gradientLenght;
        let VecComb;
        this.bricks.forEach(brick => {
            //if brick does not exist , don't draw
            if (!brick.status) return;
            //else draws each Brick
            this.ctx.beginPath();
            this.ctx.rect(brick.x, brick.y, this.brickW, this.brickH)
            this.ctx.fillStyle = brick.lifes == 1 ? "green" : brick.lifes == 2 ? "blue" : brick.lifes == 3 ? "yellow" : 'red';
            this.ctx.fill();
            this.ctx.lineWidth = "1";
            this.ctx.strokeStyle = brick.lifes == 1 ? "lightgreen" : brick.lifes == 2 ? "lightblue" : brick.lifes == 3 ? "lightyellow" : 'lightred';
            this.ctx.stroke()
            this.ctx.closePath();


            if (this.shading) {
                //dynamic shading model
                //vector
                this.ctx.beginPath()
                centerPointX = brick.x + (this.brickW / 2);
                centerPointY = brick.y + (this.brickH / 2);
                console.log(brick.x, brick.y)
                console.log(centerPointX, brick.y)
                xVec = (this.x - centerPointX)
                yVec = (this.y - centerPointY)
                console.log(xVec, yVec)
                obj = outOfCanvas(centerPointX, xVec, centerPointY, yVec)
                xVec = obj.endx //* multiplier
                yVec = obj.endy //* multiplier
                //xVec = xVec*multiplier
                //yVec = yVec*multiplier
                //Gradient



                console.log(xVec, yVec)


                //VecComb = Math.abs((xVec+yVec))
                //console.log(VecComb)
                gradientLenght = Math.sqrt(Math.pow(Math.abs(xVec), 2) + Math.pow(Math.abs(yVec), 2))
                console.log(gradientLenght, xVec, yVec)
                console.log(centerPointX, centerPointY)
                gradient = this.ctx.createRadialGradient(xVec, yVec, gradientLenght, xVec, yVec, gradientLenght * 10);

                //console.log(this.ctx.createRadialGradient(xVec, yVec, 1000, xVec, yVec, 1000))
                brickColor = brick.lifes == 1 ? "#88ff88" : brick.lifes == 2 ? "#8888ff" : brick.lifes == 3 ? "#ffff88" : '#ff8888';
                gradient.addColorStop(0, brickColor);
                gradient.addColorStop(1, '#cccc00');

                this.ctx.fillStyle = gradient;
                //this.ctx.fillStyle = '#999999';


                this.ctx.fillRect(brick.x, brick.y, this.brickW, this.brickH);

                this.ctx.arc(xVec, xVec, this.ballR, 0, Math.PI * 2);
                this.ctx.fillStyle = "#0000";
                this.ctx.fill()



                this.ctx.closePath();

            }
        });
        // console.log(bricks)

    }

    collisionDetection() {
        this.bricks.forEach(brick => {
            //if brick does not exist, don't detect collision
            if (!brick.status) return;
            //True if x is bigger than the left side position and  smaller than the right side position /
            let collisionBrickW = this.x > brick.x && this.x < brick.x + this.brickW,
                //True if y is bigger than the Bottom side position and smaller than the Top  side position 

                collisionBrickH = this.y > brick.y && this.y < brick.y + this.brickH;
            // If true , Ball is inside the Brick
            if (collisionBrickW && collisionBrickH) {
                // by collision invert Ball Movement
                this.movementY = -this.movementY;
                //reduce lifes
                brick.lifes--;
                // and delete the brick if lifes is at 0
                brick.status = brick.lifes == 0 ? 0 : 1;
                // reduce brick count
                if (brick.status == 0) this.brickCount--;

            }
        })
    }

    drawLifes() {
        this.ctx.fillStyle = "white";
        this.ctx.font = "bold 16px Arial"
        this.ctx.fillText(`lifes : ${this.playerLifes}`, 12, 20);
    }

    reduceLife() {
        this.x = this.canvas.width / 2
        this.y = this.canvas.height / 2 + 90
        this.movementX = 6
        this.movementY = -6
        this.playerLifes--;
    }

    //arrow function will link "this" to where it is written not executed?
    outOfCanvas = (vert1, xVec, vert2, yVec) => {
        let endx;
        let endy;
        if (Math.sign(xVec) == 1 && Math.sign(yVec) == 1) {
            for (let i = 1;; i++) {
                xVec = xVec * i;
                endx = vert1 - xVec;

                yVec = yVec * i;
                endy = vert2 - yVec;
                if (endx < 0 && endy < 0) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }

        } else if (Math.sign(xVec) == -1 && Math.sign(yVec) == 1) {
            xVec = Math.abs(xVec)
            for (let i = 1;; i++) {
                xVec = xVec * i;
                endx = vert1 + xVec;

                yVec = yVec * i;
                endy = vert2 - yVec;
                if (endx > this.ctx.canvas.width && endy < 0) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }

        } else if (Math.sign(xVec) == 1 && Math.sign(yVec) == -1) {
            yVec = Math.abs(yVec)
            for (let i = 1;; i++) {
                xVec = xVec * i;
                endx = vert1 - xVec;

                yVec = yVec * i;
                endy = vert2 + yVec;
                if (endx < 0 && endy > this.ctx.canvas.height) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }

        } else if (Math.sign(xVec) == -1 && Math.sign(yVec) == -1) {
            xVec = Math.abs(xVec)
            yVec = Math.abs(yVec)
            for (let i = 1;; i++) {
                xVec = xVec * i;
                endx = vert1 + xVec;

                yVec = yVec * i;
                endy = vert2 + yVec;
                if (endx > this.ctx.canvas.width && endy > this.ctx.canvas.height) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }


            ///////////////////////////////////////////////
            ///////////////////////////////////////////////

        } else if (Math.sign(xVec) == 0 && Math.sign(yVec) == 1) {

            for (let i = 1;; i++) {
                xVec = 0;
                endx = vert1 + xVec;

                yVec = yVec * i;
                endy = vert2 - yVec;
                if (endy < 0) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }
        } else if (Math.sign(xVec) == 0 && Math.sign(yVec) == -1) {
            yVec = Math.abs(yVec)
            for (let i = 1;; i++) {
                xVec = 0;
                endx = vert1 + xVec;

                yVec = yVec * i;
                endy = vert2 + yVec;
                if (endy > this.ctx.canvas.height) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }
        } else if (Math.sign(xVec) == 1 && Math.sign(yVec) == 0) {
            yVec = Math.abs(yVec)
            for (let i = 1;; i++) {
                xVec = xVec * i;
                endx = vert1 - xVec;

                yVec = 0;
                endy = vert2 + yVec;
                if (endx < 0) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }
        } else if (Math.sign(xVec) == -1 && Math.sign(yVec) == 0) {
            xVec = Math.abs(xVec)
            for (let i = 1;; i++) {
                xVec = xVec * i;
                endx = vert1 + xVec;

                yVec = 0;
                endy = vert2 + yVec;
                if (endx > this.ctx.canvas.width) {
                    return {
                        endx: endx,
                        endy: endy
                    }
                }
            }
        } else if (Math.sign(xVec) == 0 && Math.sign(yVec) == 0) {
            xVec = 0;
            endx = vert1 + xVec;

            yVec = 0;
            endy = vert2 + yVec;
            return {
                endx: endx,
                endy: endy
            }

        }
    }





    drawShadows(outOfCanvas) {
        let xVec1;
        let yVec1;
        let xVec2;
        let yVec2;
        let obj;
        let gradient = this.ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.gradientsize);
        gradient.addColorStop(0, '#888822');
        gradient.addColorStop(.5, '#009999');
        gradient.addColorStop(1, '#006677');
        if (this.shadowsCatcher) {

            this.ctx.strokeStyle = gradient
            this.ctx.fillStyle = gradient;
            //this.ctx.rect(this.catcherX, this.canvas.height - this.catcherH, this.catcherW, this.catcherH);
            //Catcher Shadow//
            //console.log(outOfCanvas(49,23,14,214))
            //console.log(this.catcher)
            xVec1 = (this.x - this.catcherX)
            //y (this.canvas.height - this.catcherH)
            // x2 (this.catcherX + thiscatcherW)
            yVec1 = (this.y - this.canvas.height - this.catcherH)
            obj = outOfCanvas(this.catcherX, xVec1, (this.canvas.height - this.catcherH), yVec1)
            xVec1 = obj.endx
            yVec1 = obj.endy
            this.ctx.beginPath();

            this.ctx.moveTo(this.catcherX, (this.canvas.height - this.catcherH));
            this.ctx.lineTo(xVec1, yVec1);
            xVec2 = (this.x - this.catcherX)
            yVec2 = (this.y - (this.canvas.height - this.catcherH))
            obj = outOfCanvas(this.catcherX, xVec2, (this.canvas.height - this.catcherH), yVec2)
            xVec2 = obj.endx
            yVec2 = obj.endy
            this.ctx.lineTo(xVec2, yVec2);
            this.ctx.lineTo(this.catcherX, (this.canvas.height - this.catcherH));
            this.ctx.stroke()
            this.ctx.fill()


            this.ctx.moveTo(this.catcherX, (this.canvas.height - this.catcherH));
            this.ctx.lineTo(xVec2, yVec2);
            xVec1 = (this.x - (this.catcherX + this.catcherW))
            yVec1 = (this.y - (this.canvas.height - this.catcherH))
            obj = outOfCanvas((this.catcherX + this.catcherW), xVec1, (this.canvas.height - this.catcherH), yVec1)


            xVec1 = obj.endx
            yVec1 = obj.endy
            this.ctx.lineTo(xVec1, yVec1);
            this.ctx.lineTo((this.catcherX + this.catcherW), (this.canvas.height - this.catcherH));
            this.ctx.fill()
            this.ctx.stroke()


            this.ctx.moveTo((this.catcherX + this.catcherW), (this.canvas.height - this.catcherH));
            this.ctx.lineTo(xVec1, yVec1);
            xVec2 = (this.x - (this.catcherX + this.catcherW))
            yVec2 = (this.y - (this.canvas.height - this.catcherH))
            obj = outOfCanvas((this.catcherX + this.catcherW), xVec2, (this.canvas.height - this.catcherH), yVec2)
            xVec2 = obj.endx
            yVec2 = obj.endy
            this.ctx.lineTo(xVec2, yVec2);
            this.ctx.lineTo((this.catcherX + this.catcherW), (this.canvas.height - this.catcherH));
            this.ctx.fill()
            this.ctx.stroke()
            this.ctx.closePath();
        }
        if (this.shadows) {
            this.bricks.forEach(brick => {
                if (brick.status == 0) {
                    return;
                } else {

                    //first EdgeShadow

                    //calc vector for vertex1
                    xVec1 = (this.x - brick.x)

                    yVec1 = (this.y - brick.y)

                    obj = outOfCanvas(brick.x, xVec1, brick.y, yVec1)
                    xVec1 = obj.endx
                    yVec1 = obj.endy
                    this.ctx.beginPath();
                    //this.ctx.strokeStyle = '#006677'


                    this.ctx.strokeStyle = gradient
                    this.ctx.fillStyle = gradient;
                    //this.ctx.fillStyle = '#006677'
                    this.ctx.moveTo(brick.x, brick.y);
                    this.ctx.lineTo(xVec1, yVec1);
                    //calc vector for vertex2
                    xVec2 = (this.x - brick.x)

                    yVec2 = (this.y - brick.y2)

                    obj = outOfCanvas(brick.x, xVec2, brick.y2, yVec2)
                    xVec2 = obj.endx
                    yVec2 = obj.endy
                    this.ctx.lineTo(xVec2, yVec2);
                    this.ctx.lineTo(brick.x, brick.y2);
                    this.ctx.stroke()
                    this.ctx.fill()

                    //second EdgeShadow
                    this.ctx.moveTo(brick.x, brick.y2);
                    this.ctx.lineTo(xVec2, yVec2);

                    xVec1 = (this.x - brick.x2)

                    yVec1 = (this.y - brick.y2)

                    obj = outOfCanvas(brick.x2, xVec1, brick.y2, yVec1)
                    xVec1 = obj.endx
                    yVec1 = obj.endy
                    this.ctx.lineTo(xVec1, yVec1);
                    this.ctx.lineTo(brick.x2, brick.y2);

                    this.ctx.fill()
                    this.ctx.stroke()

                    //third EdgeShadow
                    this.ctx.moveTo(brick.x2, brick.y2);
                    this.ctx.lineTo(xVec1, yVec1);

                    xVec2 = (this.x - brick.x2)
                    yVec2 = (this.y - brick.y)

                    obj = outOfCanvas(brick.x2, xVec2, brick.y, yVec2)
                    xVec2 = obj.endx
                    yVec2 = obj.endy
                    this.ctx.lineTo(xVec2, yVec2);
                    this.ctx.lineTo(brick.x2, brick.y);

                    this.ctx.fill()
                    this.ctx.stroke()

                    this.ctx.closePath();
                }
            })
        }
    }

    cleanCanvas() {
        const canvases = Array.from(document.getElementsByTagName('canvas'))
        if (canvases.length > 0) {
            canvases.forEach(canvas => {
                canvas.remove();
            })
        }
    }
    
    drawTryAgainScreen() {
        document.getElementById('container').innerHTML = `
        <div class="card col-sm-6  col-md-4 col-lg-3 pt-3  mx-auto my-auto  bg-dark text-light rounded border border-secondary shadow-lg ">
            <div class="card-head text-center border-secondary">
                <h2>Try Again ?</h2>
            </div>
            <div class="card-body">
                <div class="py-3" id="output"></div>
                <div class="container text-center ">
                    <form onclick=tryAgainHandler(event)>
                        <button value="yes" class=" m-3   btn btn-lg btn-success   text-center"
                            type="submit">Yes</button>
                        <button value="no" class=" m-3 btn btn-lg btn-danger   text-center"
                            type="submit">No</button>
                    </form>
                </div>
            </div>
        </div>`;
    }

    drawYouWonScreen() {
        document.getElementById('container').innerHTML = `
        <div class="card col-sm-6 col-md-4 col-lg-3  pt-3  mx-auto my-auto  bg-dark text-light rounded border border-secondary shadow-lg ">
            <div class="card-head text-center border-secondary">
                <h1>Congratulation</h1>
                <h2>You Won</h2>
                <br><br><br>
                <h2>Do you want to try again?</h2>
            </div>
            <div class="card-body">
                <div class="py-3" id="output"></div>
                <div class="container text-center ">
                    <form onclick=tryAgainHandler(event)>
                        <button value="yes" class=" m-3   btn btn-lg btn-success   text-center"
                            type="submit">Yes</button>
                        <button value="no" class=" m-3 btn btn-lg btn-danger   text-center" type="submit">No</button>
                    </form>
                </div>
            </div>
        </div>`;
    }





    draw = () => {
        const that = this
        if (this.pausedGame === true) {
            return;
        }
        if (GameOver()) {
            console.log('gameover')
            clearInterval(this.intervalId)
            this.drawTryAgainScreen()
            return;
        }
        if (GameWon()) {
            clearInterval(this.intervalId)
            this.drawYouWonScreen()
            return;
        }
        // console.log(that)
        //console.log(that.ctx)


        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        if (this.shadows) {
            this.drawBackground()
        }
        this.drawShadows(this.outOfCanvas)
        this.drawBricks(this.outOfCanvas);
        this.drawBall();
        this.drawcatcher();
        this.drawLifes()
        this.collisionDetection();

        //////////////////
        /// Game Logic ///
        //////////////////

        if (hitCanvasWall())
            that.movementX = -that.movementX;

        if (hitCanvasTop() || hitCatcher())
            //invert y movement 
            that.movementY = -that.movementY;

        if (loss()) {
            that.reduceLife()
            //setMovement()
            //Reload Page
            //document.location.reload()
        };
        /* if (this.playerLifes === 0) {
            this.playerLifes = 6;
            document.location.reload();
        } */


        const RIGHT_ARROW = 39,
            LEFT_ARROW = 37;
        // all functions in setInterval are executed

        function GameOver() {
            return that.playerLifes == 0
        }

        function GameWon() {
            return that.brickCount == 0
        }

        function hitCatcher() {
            return hitCanvasBottom() && ballOverCatcher();
        }
        // checks if the ball and Catcher are in the same x space
        function ballOverCatcher() {
            return that.x > that.catcherX && that.x < that.catcherX + that.catcherW;
        }

        function hitCanvasBottom() {
            return that.y + that.movementY > that.canvas.height - that.ballR;
        }
        // game over if ball hits the canvas bottom but the Catcher in not in the same x space
        function loss() {
            return hitCanvasBottom() && !ballOverCatcher()
        }

        function hitCanvasWall() {
            return that.x + that.movementX > that.canvas.width - that.ballR || that.x + that.movementX < that.ballR;
        }

        function hitCanvasTop() {
            return that.y + that.movementY < that.ballR;
        }

        function xOutOfBounds() {
            return that.x + that.movementX > that.canvas.width - that.ballR || that.x + that.movementX < that.ballR;
        }

        function rightPressed(e) {
            return e.keyCode == RIGHT_ARROW;
        }

        function leftPressed(e) {
            return e.keyCode == LEFT_ARROW;
        }

        function pausePressed(e) {
            // console.log(that.pausedGame)
            //console.log(e.keyCode == 80, that.pausedGame)
            /* if (e.keyCode == 80) {
                if (that.pausedGame == false) {
                    that.pausedGame = true
                } else {
                    that.pausedGame = false
                }
            }
             */
            //console.log('p')
            // console.log(that.pausedGame)
            // return e.keyCode == 80 && that.pausedGame == false ? true : false
        }

        function setMovement() {
            let x = Math.floor(Math.random() * 10) + (-4)
            that.movementX = x
            that.movementY = Math.abs(x) - 6
            console.log(that.movementX, that.movementY)
        }

        function keyDown(e) {

            that.rightKey = rightPressed(e);
            that.leftKey = leftPressed(e);
            /* that.pausedGame = */ // pausePressed(e)
        }

        function keyUp(e) {
            that.rightKey = rightPressed(e) ? false : that.rightKey;
            that.leftKey = leftPressed(e) ? false : that.leftKey;

        }

        document.addEventListener("keydown", keyDown, false);
        document.addEventListener("keyup", keyUp, false);

        let maxX = that.canvas.width - that.catcherW,
            minX = 0,
            catcherDelta = that.rightKey ? 7 : that.leftKey ? -7 : 0;

        that.catcherX = that.catcherX + catcherDelta;
        that.catcherX = Math.min(that.catcherX, maxX);
        that.catcherX = Math.max(that.catcherX, minX);

        //Append movement
        that.x += that.movementX;
        that.y += that.movementY;


    }
   
    drawGame(fps) {
        console.log(this.pausedGame)

        //16.67 ms = 60 fps
        this.intervalId = setInterval(this.draw, fps)

    }
    logIn(boolean, account) {
        if (account) {
            this.logedIn = boolean;
            this.accountName = account.accountName
            this.firstName = account.firstName
            this.lastName = account.lastName
            this.email = account.email
            this.highScore = account.highScore
            this.passWord = account.passWord
            this.id;
        }

        const nav = document.getElementById('profile')
        nav.innerHTML = `<li class="nav-item ml-auto"><a class="nav-link">HighScore : ${this.highScore}</a></li>
        <li class="nav-item dropdown ml-auto">
            <a class="nav-link dropdown-toggle text-light" id="navbarDropdownMenuLink-4" data-toggle="dropdown"
                aria-haspopup="true" aria-expanded="false">
                ${this.accountName} </a>
            <div class="dropdown-menu dropdown-menu-right dropdown-info bg-dark shadow-lg"
                aria-labelledby="navbarDropdownMenuLink-4">
                <div class="card mx-2">
                    <div class="card-head">
                    </div>
                    <div class="card-body">
                        <button onclick=logoutHandler() class="btn btn-block btn-primary">LogOut</button>
                    </div>
                </div>
            </div>
        </li>   `

    }

    createNavbar(x) {
        let nav;
        if (x == 'main') {
            nav = document.getElementById('nav')
            nav.innerHTML = ` <a class="navbar-brand" href="#">BreakOut.io</a>
            
            <ul id="profile" class="navbar-nav ml-auto">
               
            </ul>`

        } else if (x == 'game') {
            nav = document.getElementById('nav')
            nav.innerHTML = ` <a class="navbar-brand" href="#">BreakOut</a>
            <ul class="navbar-nav font-weight-bold">
                <li class="nav-item">
                    <a onclick=getLobbyHandler(event) class="nav-link" href="#">Main Menu</a>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle" href="#" id="graphics" data-toggle="dropdown">
                        Graphics
                    </a>
                    <div onclick=graphicHandler(event) class="dropdown-menu bg-dark  font-weight-bold">
                        <a id="sb" value=${this.shadows ? "on" : "off" } class="dropdown-item text-light" href="#">shadows Bricks : <span class=${this.shading ? "text-success" : "text-danger" }>${this.shadows ? "on" : "off" } </span> </a>
                        <a id="sc" value=${this.shadowsCatcher ? "on" : "off" }  class="dropdown-item text-light" href="#">shadows Catcher: <span class=${this.shading ? "text-success" : "text-danger" }>${this.shadowsCatcher ? "on" : "off" }</span> </a>
                        <a id="sh" value=${this.shading ? "on" : "off" } class="dropdown-item text-light" href="#">Shading : <span class=${this.shading ? "text-success" : "text-danger" }>${this.shading ? "on" : "off" }</span> </a>
                    </div>
                </li>
            </ul>
            <ul id="profile" class="navbar-nav ml-auto">
               
            </ul>`
        }
    }
    createRegister() {
        const container = document.getElementById('container')
        container.innerHTML = ` <div class="card col-sm-6 col-md-4 col-lg-3 pt-5  mx-auto my-auto  bg-dark text-light rounded border border-secondary shadow-lg ">
        <div class="card-head text-center">
            <h2>Register an Account</h2>
        </div>
        <div class="card-body">
            <form id="form">
                <div>
                    <div class="form-group">
                        <label for="accountName">Account Name*</label>
                        <input id="accountName" class="form-control" type="text" placeholder="Account Name">
                    </div>
                    <div class="form-group">
                        <label for="firstName">Firstname*</label>
                        <input id="firstName" class="form-control" type="text" placeholder="Lastname">
                    </div>
                    <div class="form-group">
                        <label for="lastName">Lastname*</label>
                        <input id="lastName" class="form-control" type="text" placeholder="Lastname">
                    </div>
                    <div class="form-group">
                        <label for="email">email*</label>
                        <input id="email" class="form-control" type="text" placeholder="email">
                    </div>
                    <div class="form-group">
                        <label for="passWord">Password*</label>
                        <input id="passWord" class="form-control" type="text" placeholder="Password">
                    </div>
                    <div class="form-group">
                        <label for="passWordR">repeat Password*</label>
                        <input id="passWordR" class="form-control" type="text" placeholder="repeat Password">
                    </div>
                </div>
                <div class="py-3" id="output"></div>
                <div class="container text-center ">
                    <button onclick=registerHandler(event) class="btn btn-primary btn-block text-center"
                        type="submit">Submit</button>
                </div>
            </form>
        </div>
    </div>`

    }
    createLogin() {
        const container = document.getElementById('container')
        container.innerHTML = `<div id="container" class="col-12 row position-absolute  bg-transparent">
        <div
            class="card col-sm-6 col-md-4 col-lg-3 pt-5 my-5 mx-auto my-auto  bg-dark text-light rounded border border-secondary shadow-lg ">
            <div class="card-head text-center border-secondary">
                <h2>Login</h2>
            </div>
            <div class="card-body">
                <form id="form">
                    <div>
                        <div class="form-group">
                            <label for="accountName">Account Name*</label>
                            <input id="accountName" class="form-control" type="text" placeholder="Account Name">
                        </div>
                        <div class="form-group">
                            <label for="passWord">Password*</label>
                            <input id="passWord" class="form-control" type="text" placeholder="Password">
                        </div>
                    </div>
                    <div class="py-3" id="output"></div>
                    <div class="container text-center ">
                        <button onclick=loginHandler(event) class="btn btn-primary btn-block text-center"
                            type="submit">login</button>
                    </div>
                </form>
            </div>
            <hr class="bg-secondary">
            <div class="card-footer p-4  text-center ">
                <div class="card-text">
                    new Visitor? <a href='' onclick=getRegisterHandler(event) > Create an Account</a>
                </div>
            </div>
        </div>
    </div> `
    }

    createlobby() {
        const container = document.getElementById('container')
        container.innerHTML = `<div
        class="card col-sm-6 col-md-4 col-lg-3 py-5  mx-auto my-auto  bg-dark text-light rounded border border-secondary shadow-lg ">
        <div class="card-head text-center">
            <h4>welcome to</h4>
            <h1>Breakout</h1>
        </div>
        <div class="btn-group btn-group-toggle p-4  " data-toggle="buttons">
            <label class="btn btn-info active">
              <input id="onePlayer" type="radio" name="options" id="option1" autocomplete="off" checked> One Player
            </label>
            <label class="btn btn-info">
              <input id="twoPlayer" type="radio" name="options" id="option2" autocomplete="off"> two Players
            </label>
          </div>
        <div class="card-body">
            <button onclick=StartGameHandler(event) class="btn btn-primary btn-block ">Start Game</button>
        </div>
    </div>`

    }

    refreshContainer() {
        const container = document.getElementById('container')
        container.innerHTML = '';
    }

    /* static account(accountName, firstName, lastName, email, passWord, data) {
        this.accountName = accountName,
            this.firstName = firstName,
            this.lastName = lastName,
            this.email = email,
            this.passWord = passWord,
            this.id = data == null ? 0 : data.length
    } */

    setData(data) {
        this.shadows = data.shadows;
        this.shadowsCatcher = data.shadowsCatcher;
        this.shading = data.shading;
    }
}






class Account {
    constructor(accountName, firstName, lastName, email, passWord, highScore) {
        this.accountName = accountName
        this.firstName = firstName
        this.lastName = lastName
        this.email = email
        this.passWord = passWord
        this.highScore = highScore
    }
}









//console.log(ctx)