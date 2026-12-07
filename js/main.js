let game;
game = new Game();

if (game.checkLogin()) {
    game.createlobby()
    game.createNavbar('game')
} else {
    game.createLogin()
    game.createNavbar('main')
}

function registerHandler(e) {
    document.getElementById('output').innerHTML = '';
    let data;
    const accountName = document.getElementById('accountName').value
    const firstName = document.getElementById('firstName').value
    const lastName = document.getElementById('lastName').value
    const email = document.getElementById('email').value
    const passWord = document.getElementById('passWord').value
    const passWordR = document.getElementById('passWordR').value
    regex = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!regex.test(email)) {
        document.getElementById('output').className = 'text-warning text-center py-3'
        document.getElementById('output').innerHTML = 'email is not valid';
    } else {
        if (accountName == '' || firstName == '' || lastName == '' || email == '') {
            //div.className = 'text-warning'
            document.getElementById('output').className = 'text-warning text-center py-3'
            document.getElementById('output').innerHTML = 'Please fill out every Input';

        } else {
            if (passWord != passWordR) {
                document.getElementById('output').className = 'text-warning text-center py-3'
                document.getElementById('output').innerHTML = 'Your Password does not match';
            } else {

                data = JSON.parse(localStorage.getItem('data'))

                const account = new Account(accountName, firstName, lastName, email, passWord, 0, (data == null ? 0 : data.length), true, false, false, false, false, 16.67, false)
                console.log(data)
                console.log(account)
                let check = true;
                if (data == null) {

                    data = [];
                } else {

                    data.forEach(element => {
                        if (element.accountName == account.accountName) {
                            document.getElementById('output').innerHTML = 'This Account Name is allready taken, please choose a different one'
                            document.getElementById('output').className = 'text-warning text-center py-3'
                            check = false
                        }
                    });

                }
                if (check) {
                    data.push(account)
                    localStorage.setItem('data', JSON.stringify(data))
                    game.logIn(account)
                    game.createNavbar('game')
                    game.addNavAccount()
                    //game.createNavbar('profile')
                    game.createlobby()
                }
            }
        }
    }
    e.preventDefault()
}

function StartGameHandler(e) {
    if (game.intervalId != undefined) {
        game.clearGame()
    }
    const onePlayer = document.getElementById('onePlayer').checked
    //const twoPlayer = document.getElementById('twoPlayer').checked
    if (onePlayer) {
        game.playerLifes = 9
        game.score = 0;
        game.EventListenerAdding()
        game.refreshContainer()
        game.createCanvas()
        game.drawCanvas()
        game.createBricks(game.randomNumGen)
        game.playMusic()
        game.drawGame()

    } else {
        game.playerLifes = 9
        game.score = 0;
        game.EventListenerAdding()
        game.refreshContainer()
        game.createCanvas()
        game.drawCanvas()
        game.reWriteBrickData()
        game.aiCreateBricks(game.randomNumGen)
        game.playMusic()
        game.drawGameVsAi()

    }
    e.preventDefault()
}

function loginHandler(e) {
    document.getElementById('output').innerHTML = '';
    let data;
    const accountName = document.getElementById('accountName').value
    const passWord = document.getElementById('passWord').value
    if (accountName == '' || passWord == '') {
        document.getElementById('output').className = 'text-warning text-center py-3'
        document.getElementById('output').innerHTML = accountName == '' && passWord == '' ? 'Please fill in Account Name & Password' : accountName == '' ? 'Please fill in your Account Name' : 'Please fill in your Password'
    } else {
        data = JSON.parse(localStorage.getItem('data'))
        if (data == null) {
            document.getElementById('output').className = 'text-warning text-center py-3'
            document.getElementById('output').innerHTML = 'Can not find your Account';
        } else {
            let check = true;
            data.forEach(acc => {
                if (acc.accountName == accountName) {
                    check = false
                    if (acc.passWord == passWord) {
                        const account = new Account(acc.accountName, acc.firstName, acc.lastName, acc.email, acc.passWord, acc.highScore, acc.id, true, acc.shadows, acc.shadowsCatcher, acc.shading, acc.fog, acc.fps, acc.music)
                        game.createNavbar('game')
                        game.logIn(account)
                        saveDataLocal()
                        game.createlobby()
                    } else {
                        document.getElementById('output').className = 'text-warning text-center py-3'
                        document.getElementById('output').innerHTML = 'Password is not correct';
                    }
                }
            })
            if (check) {
                document.getElementById('output').className = 'text-warning text-center py-3'
                document.getElementById('output').innerHTML = 'Can not find your Account';
            }

        }
    }
    e.preventDefault()
}

function getRegisterHandler(e) {

    game.createRegister()
    e.preventDefault()
}

function tryAgainHandler(e) {
console.log('dsa')
    if (e.target.value == 'yes') {
        if (game.aiActive) {
            game.playerLifes = 9
            game.aiLifes = 9
            game.score = 0;
            game.cleanCanvas()
            game.refreshContainer()
            game.createCanvas()
            game.drawCanvas()
            game.reWriteBrickData()
            game.aiCreateBricks(game.randomNumGen)
            game.playMusic()
            game.drawGameVsAi()

        } else {
            
            game.playerLifes = 9
            game.score = 0;
            game.refreshContainer()
            game.createCanvas()
            game.drawCanvas()
            game.createBricks(game.randomNumGen)
            game.playMusic()
            game.drawGame()

        }
    } else {
        game.stopMusic()
        game.refreshContainer()
        game.cleanCanvas()
        game.createlobby()
    }
    e.preventDefault()
}

function logoutHandler(e) {
    if (game.intervalId != undefined) {
        game.refreshContainer()
        game.clearGame();
        game.createNavbar('main')
        game.stopMusic()
    }
    game.login = false;
    saveDataLocal()
    //game.logOut();

    game.cleanCanvas()
    game.refreshContainer()
    game.createNavbar('main')
    e.preventDefault()
}

function newLoginHandler(e) {
    game.cleanCanvas()
    game.refreshContainer()
    game.createLogin()
    e.preventDefault()
}

function graphicHandler(e) {
    if (e.target.id == "sb") {
        if (game.shadows) {
            game.shadows = false;
            e.target.value = 'off'
            e.target.children[0].textContent = 'off'
            e.target.children[0].className = 'text-danger'
        } else {
            game.shadows = true;
            e.target.value = 'on'
            e.target.children[0].textContent = 'on';
            e.target.children[0].className = 'text-success'
        }
    } else if (e.target.id == "sc") {
        if (game.shadowsCatcher) {
            game.shadowsCatcher = false;
            e.target.value = 'off';
            e.target.children[0].textContent = 'off';
            e.target.children[0].className = 'text-danger'
        } else {
            game.shadowsCatcher = true;
            e.target.value = 'on'
            e.target.children[0].textContent = 'on'
            e.target.children[0].className = 'text-success'
        }
    } else if (e.target.id == "sh") {
        if (game.shading) {
            game.shading = false;
            e.target.value = 'off'
            e.target.children[0].textContent = 'off'
            e.target.children[0].className = 'text-danger'
        } else {
            game.shading = true;
            e.target.value = 'on'
            e.target.children[0].textContent = 'on'
            e.target.children[0].className = 'text-success'
        }
    } else if (e.target.id == "fg") {
        if (game.fog) {
            game.fog = false;
            e.target.value = 'off'
            e.target.children[0].textContent = 'off'
            e.target.children[0].className = 'text-danger'
        } else {
            game.fog = true;
            e.target.value = 'on'
            e.target.children[0].textContent = 'on'
            e.target.children[0].className = 'text-success'
        }
    } else if (e.target.id == "fps") {
        if (game.fps == 33.33) {
            game.fps = 16.67;
            e.target.value = '60'
           /*  game.movementX = 8
            game.movementY = -5
            game.catcherSpeed = 12 */
            e.target.children[0].className = 'text-danger'
            e.target.children[1].className = 'text-success'
            e.target.children[2].className = 'text-danger'
            if (game.running) {
                game.clearGame()
                game.refreshContainer()
                game.createCanvas()
                game.drawCanvas()
                game.playMusic()
                game.drawGame()
            }
        } else if (game.fps == 16.67) {
            e.target.value = '120'
            game.fps = 8.33;
           /*  game.movementX = 4
            game.movementY = -2.5
            game.catcherSpeed = 6 */
            e.target.children[0].className = 'text-danger'
            e.target.children[1].className = 'text-danger'
            e.target.children[2].className = 'text-success'
            if (game.running) {
                game.clearGame()
                game.refreshContainer()
                game.createCanvas()
                game.drawCanvas()
                game.playMusic()
                game.drawGame()
            }
        } else {
            e.target.value = '30'
            game.fps = 33.33;
          /*   game.movementX = 16
            game.movementY = -10
            game.catcherSpeed = 24 */
            e.target.children[0].className = 'text-success'
            e.target.children[1].className = 'text-danger'
            e.target.children[2].className = 'text-danger'
            if (game.running) {
                game.clearGame()
                game.refreshContainer()
                game.createCanvas()
                game.drawCanvas()
                game.playMusic()
                game.drawGame()
            }
        }
    } else if (e.target.id == "mc") {
        if (game.music) {
            game.stopMusic()
            game.music = false;
            e.target.value = 'off'
            e.target.children[0].textContent = 'off'
            e.target.children[0].className = 'text-danger'
        } else {
            game.music = true
            if (game.running == true) game.playMusic()
            e.target.value = 'on'
            e.target.children[0].textContent = 'on'
            e.target.children[0].className = 'text-success'
        }
    }
    saveDataLocal()

    e.preventDefault()
}

function debugHandler(e) {
    if (e.target.id == "ds") {
        if (game.debugShadows) {
            game.debugShadows = false;
            e.target.value = 'off'
            e.target.children[0].textContent = 'off'
            e.target.children[0].className = 'text-danger'
        } else {
            game.debugShadows = true;
            e.target.value = 'on'
            e.target.children[0].textContent = 'on';
            e.target.children[0].className = 'text-success'
        }
        saveDataLocal()
        e.preventDefault()
    }
}

function getLobbyHandler(e) {

    if (game.intervalId != undefined) {
        game.stopMusic()
        game.clearGame()
    }
    if (game.login == true) {
        saveDataLocal()
        game.cleanCanvas()
        game.refreshContainer()
        game.createlobby()
    } else {
        game.cleanCanvas()
        game.refreshContainer()
    }
    e.preventDefault();
}

function getLoginHandler() {
    game.refreshContainer()
    game.createLogin()
}

function getLeaderBoardHandler() {
    saveDataLocal()
    game.refreshContainer()
    game.createLeaderBoard()
}

function saveDataLocal() {
    const account = new Account(game.accountName, game.firstName, game.lastName, game.email, game.passWord, game.highScore, game.id, game.login, game.shadows, game.shadowsCatcher, game.shading, game.fog, game.fps, game.music)
    let data = JSON.parse(localStorage.getItem('data'))
    data.forEach((acc, i) => {
        if (acc.id == game.id) {
            data[i] = account;
        }
    })
    localStorage.setItem('data', JSON.stringify(data))
}

function ruleHandler(e) {
    game.refreshContainer()
    game.createRuleBlock()
    e.preventDefault()
}

window.onload = function () {
    const data = JSON.parse(localStorage.getItem('data'))
    if (data != null) {
        data.forEach((acc, i) => {
            if (acc.login) {
                const account = new Account(game.accountName, game.firstName, game.lastName, game.email, game.passWord, game.highScore, game.id, game.login, game.shadows, game.shadowsCatcher, game.shading, game.fog, game.fps, game.music)
                game.logIn(account)
                game.login = true;
                data[i] = account;
                console.log(account.shadows)
            }
        })
    }
}

/* function updateGame() {
    const data = JSON.parse(localStorage.getItem('data'))
    if (data != null) {
        console.log(data)
        data.forEach((acc) => {
            if (acc.login) {
                const account = new Account(acc.accountName, acc.firstName, acc.lastName, acc.email, acc.passWord, acc.highScore, acc.id, acc.logIn)
                game.logIn(account)
            }
        })
    }
} */