class Menu {
  addNavigation(): void {
    const nav = document.getElementById('profile');
    nav.innerHTML = `<li id="navScore" class="nav-item ml-auto"><a class="nav-link">HighScore : ${this.highScore}</a></li>
        <li class="nav-item dropdown ml-auto">
            <a class="nav-link dropdown-toggle text-info cursor-pointer" id="navbarDropdownMenuLink-4" data-toggle="dropdown"
                aria-haspopup="true" aria-expanded="false">
                ${this.accountName} </a>
            <div class="dropdown-menu dropdown-menu-right dropdown-info bg-dark shadow-lg"
                aria-labelledby="navbarDropdownMenuLink-4">
                <div class="card mx-2 border border-dark">
                    <div class="card-head">
                    </div>
                    <div class="card-body bg-dark">
                        <button onclick= game.logoutHandler(event) class="btn btn-block btn-primary cursor-pointer">LogOut</button>
                    </div>
                </div>
            </div>
        </li>   `;
  }

  updateNavScore(): void {
    document.getElementById('navScore').innerHTML = `<a class="nav-link">HighScore : ${this.highScore}</a>`;
  }

  createNavbar(x): void {
    let nav;
    if (x == 'main') {
      nav = document.getElementById('nav');
      nav.innerHTML = ` <a class="navbar-brand" href="#">BreakOut.io</a>
            <ul id="profile" class="navbar-nav ml-auto">
            <ul id="profile" class="navbar-nav ml-auto font-weight-bold">
            <li id="logIn" class="nav-item ml-auto"><a class="nav-link cursor-pointer" onclick= game.newLoginHandler(event)> Login</a></li>
        </ul>
          `;
    } else if (x == 'game') {
      nav = document.getElementById('nav');
      nav.innerHTML = ` <a class="navbar-brand cursor-pointer" href="#">BreakOut</a>
            <ul class="navbar-nav font-weight-bold">
                <li class="nav-item">
                    <a onclick= game.getLobbyHandler(event) class="nav-link cursor-pointer" href="#">Main Menu</a>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle cursor-pointer" href="#" id="graphics" data-toggle="dropdown">
                        Options
                    </a>
                    <div onclick= game.graphicHandler(event) class="dropdown-menu bg-dark  font-weight-bold">
                        <a id="sb" value=${this.shadows ? 'on' : 'off'} class="dropdown-item text-light cursor-pointer" href="#">shadows Bricks : <span class=${this.shadows ? 'text-success' : 'text-danger'}>${this.shadows ? 'on' : 'off'} </span> </a>
                        <a id="sc" value=${this.shadowsCatcher ? 'on' : 'off'}  class="dropdown-item text-light cursor-pointer" href="#">shadows Catcher: <span class=${this.shadowsCatcher ? 'text-success' : 'text-danger'}>${this.shadowsCatcher ? 'on' : 'off'}</span> </a>
                        <a id="sh" value=${this.shading ? 'on' : 'off'} class="dropdown-item text-light cursor-pointer" href="#">Shading : <span class=${this.shading ? 'text-success' : 'text-danger'}>${this.shading ? 'on' : 'off'}</span> </a>
                        <a id="fg" value=${this.fog ? 'on' : 'off'} class="dropdown-item text-light cursor-pointer" href="#"> Fog : <span class=${this.fog ? 'text-success' : 'text-danger'}>${this.fog ? 'on' : 'off'}</span> </a>
                        <a id="lf" value=${this.lensFlare ? 'on' : 'off'} class="dropdown-item text-light cursor-pointer" href="#"> lensFlare : <span class=${this.lensFlare ? 'text-success' : 'text-danger'}>${this.lensFlare ? 'on' : 'off'}</span> </a>
                        <a id="fps" value=${this.fps == 33.33 ? '30' : 16.67 ? '60' : '120'} class="dropdown-item text-light cursor-pointer" href="#"> FPS : <span class=${this.fps == 33.33 ? 'text-success' : 'text-danger'}>
                        30</span> | <span class=${this.fps == 16.67 ? 'text-success' : 'text-danger'}>
                        60</span> | <span class=${this.fps == 8.33 ? 'text-success' : 'text-danger'}>
                        120</span></a>
                        <a id="sm" value=${this.slowMo ? 'on' : 'off'} class="dropdown-item text-light cursor-pointer" href="#"> SlowMo : <span class=${this.slowMo ? 'text-success' : 'text-danger'}>${this.slowMo ? 'on' : 'off'} </span> </a>
                        <a id="mc" value=${this.music ? 'on' : 'off'} class="dropdown-item text-light cursor-pointer" href="#"> Music : <span class=${this.music ? 'text-success' : 'text-danger'}>${this.music ? 'on' : 'off'} </span> </a>
                    </div>
                </li>
                <li class="nav-item dropdown">
                    <a class="nav-link dropdown-toggle cursor-pointer" href="#" id="graphics" data-toggle="dropdown">
                        Debug
                    </a>
                    <div onclick= game.debugHandler(event) class="dropdown-menu bg-dark  font-weight-bold cursor-pointer">
                    <a id="ds" value=${this.debugShadows ? 'on' : 'off'} class="dropdown-item text-light cursor-pointer"  href="#"> ShadowDebug : <span class=${this.debugShadows ? 'text-success' : 'text-danger'}>${this.debugShadows ? 'on' : 'off'} </span> </a>
                    </div>
                </li>
                <li class="nav-item">
                    <a onclick= game.getLeaderBoardHandler(event) class="nav-link cursor-pointer" href="#">Leader Board</a>
                </li>

            </ul>
            <ul id="profile" class="navbar-nav ml-auto font-weight-bold">
                <li id="logIn" class="nav-item ml-auto"><a class="nav-link cursor-pointer" onclick= game.newLoginHandler(event)> Login</a></li>
            </ul>`;
    }
  }

  addNavAccount(): void {
    const nav = document.getElementById('profile');
    nav.innerHTML = `<li id="navScore" class="nav-item ml-auto"><a class="nav-link cursor-pointer">HighScore : ${this.highScore}</a></li>
        <li class="nav-item dropdown ml-auto cursor-pointer">
            <a class="nav-link dropdown-toggle text-info cursor-pointer" id="navbarDropdownMenuLink-4" data-toggle="dropdown"
                aria-haspopup="true" aria-expanded="false">
                ${this.accountName} </a>
            <div class="dropdown-menu dropdown-menu-right dropdown-info bg-dark shadow-lg"
                aria-labelledby="navbarDropdownMenuLink-4">
                <div class="card mx-2 border border-dark">
                    <div class="card-head">
                    </div>
                    <div class="card-body bg-dark">
                        <button onclick= game.logoutHandler(event) class="btn btn-block btn-primary cursor-pointer">LogOut</button>
                    </div>
                </div>
            </div>
        </li>   `;
  }

  createRegister(): void {
    const container = document.getElementById('container');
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
                        <input id="passWord" class="form-control" type="password" placeholder="Password">
                    </div>
                    <div class="form-group">
                        <label for="passWordR">repeat Password*</label>
                        <input id="passWordR" class="form-control" type="password" placeholder="repeat Password">
                    </div>
                </div>
                <div class="py-3" id="output"></div>
                <div class="container text-center ">
                    <button onclick= game.registerHandler(event) class="btn btn-primary btn-block text-center cursor-pointer"
                        type="submit">Submit</button>
                </div>
            </form>
            <hr class="bg-secondary">
            <div class="card-footer p-4  text-center ">
                <div class="card-text">
                    You allready have an Account? 
                    <br>
                    <a class="cursor-pointer" href='#' onclick= game.getLoginHandler(event) > Back to the Login </a>
                </div>
            </div>
        </div>
    </div>`;
  }

  createLogin(): void {
    const container = document.getElementById('container');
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
                            <input id="passWord" class="form-control" type="password" placeholder="Password">
                        </div>
                    </div>
                    <div class="py-3" id="output"></div>
                    <div class="container text-center ">
                        <button onclick= game.loginHandler(event) class="btn btn-primary btn-block text-center"
                            type="submit">login</button>
                    </div>
                </form>
            </div>
            <hr class="bg-secondary">
            <div class="card-footer p-4  text-center ">
                <div class="card-text">
                    new Visitor? <a href='' onclick= game.getRegisterHandler(event) > Create an Account</a>
                </div>
            </div>
        </div>
    </div> `;
  }

  createlobby(): void {
    this.aiActive = false;
    this.aiLifes = 6;
    const container = document.getElementById('container');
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
              <input id="twoPlayer" type="radio" name="options" id="option2" autocomplete="off"> vs AI
            </label>
          </div>
        <div class="card-body text-center ">
            <button onclick= game.StartGameHandler(event) class="btn btn-primary btn-block ">Start Game</button>
             <br>
             <br>
            <a href="#" onclick= "game.ruleHandler(event)"  class="text-white">Show Rules </a>
        </div>
    </div>`;
  }

  createRuleBlock(): void {
    document.getElementById('container').innerHTML = `<div
        class="card col-sm-6 col-md-5 col-lg-4 pt-1  mx-auto my-auto  bg-dark text-light rounded border border-secondary shadow-lg ">
             <button onclick= "game.getLobbyHandler(event)"  type="button" class="close pb-5 ml-auto " aria-label="Close">
                 <span aria-hidden="true">&times;</span>
             </button>
         <div class="card-head text-center">
             <h1 class="text-warning font-weight-bold">Rules of Break Out</h1>
         </div>  
         <div  class="card-body text-center overflow-auto">
             <ul  class="list-group list-group-flush bg-dark text-light">
             <li class="list-group-item list-group-item-dark bg-dark text-light"> <span class="text-danger">Red</span> Block has 4 lifes </li>
             <li class="list-group-item list-group-item-dark bg-dark text-light"> <span class="text-warning">Yellow</span> Block has 3 lifes </li>
             <li class="list-group-item list-group-item-dark bg-dark text-light"> <span class="text-primary">Blue</span> Block has 2 lifes </li>
             <li class="list-group-item list-group-item-dark bg-dark text-light"> <span class="text-success">Green</span> Block has 1 lifes </li>
             <li class="list-group-item list-group-item-dark bg-dark text-light"> Hitting a Block with the Ball will reduce its life by 1 </li>
             <li class="list-group-item list-group-item-dark bg-dark text-light"> the Ball will bounce on the side- and top walls as well as the Bricks and Catcher itself </li>
             <li class="list-group-item list-group-item-dark bg-dark text-light"> if the Ball touches the floor You will lose a life</li>
             </ul>
         </div>
     </div>`;
  }

  createLeaderBoard(): void {
    document.getElementById('container').innerHTML = `<div
       class="card h-100 col-sm-6 col-md-5 col-lg-4 pt-1  mx-auto my-auto  bg-dark text-light rounded border border-secondary shadow-lg ">
            <button onclick="game.refreshContainer()"  type="button" class="close pb-5 ml-auto " aria-label="Close">
                <span aria-hidden="true">&times;</span>
            </button>
        <div class="card-head text-center">
            <h1 class="text-warning font-weight-bold">Leader Board</h1>
        </div>  
        <div id="leaderCard" class="card-body text-center overflow-auto">
            <ul id="leaderBoardList" class="list-group list-group-flush text-light">
            </ul>
        </div>
    </div>`;
    const data = JSON.parse(localStorage.getItem('data'));
    const leaderBoard = document.getElementById('leaderBoardList');
    data.sort((x, y) => y.highScore - x.highScore);
    data.forEach((acc) => {
      leaderBoard.innerHTML += `<li class="list-group-item list-group-item-dark bg-dark text-light"><h3>
            ${acc.accountName}  : ${acc.highScore}</h3></li>`;
    });
  }
}

export default Menu;
