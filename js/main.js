let game;
game = new Game();

game.createNavbar('game')

game.createLogin()
console.log(game)




function registerHandler(e) {
    document.getElementById('output').innerHTML = '';
    let data;
    const accountName = document.getElementById('accountName').value
    const firstName = document.getElementById('firstName').value
    const lastName = document.getElementById('lastName').value
    const email = document.getElementById('email').value
    const passWord = document.getElementById('passWord').value
    const passWordR = document.getElementById('passWordR').value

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

            /*  function Account(accountName, firstName, lastName, email, passWord, data) {
                 this.accountName = accountName,
                     this.firstName = firstName,
                     this.lastName = lastName,
                     this.email = email,
                     this.passWord = passWord,
                     this.highScore = 0,
                     this.id = data == null ? 0 : data.length
             } */
            const account = new Account(accountName, firstName, lastName, email, passWord, 0)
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
                game.logIn(true, account)
                game.createlobby()

            }
        }
    }
    e.preventDefault()
}

function StartGameHandler(e) {
    const onePlayer = document.getElementById('onePlayer').checked
    const twoPlayer = document.getElementById('twoPlayer').checked
    if (onePlayer) {
        game.playerLifes = 6
        //console.log(val1, val2)
        game.refreshContainer()
        game.createCanvas()
        game.drawCanvas()
        game.createBricks(game.randomNumGen)
        console.log(game.bricks)
        //16.67 ms = 60 fps
        game.drawGame(16.67)
    }
    e.preventDefault()
}

function loginHandler(e) {
    document.getElementById('output').innerHTML = '';
    let data;
    const accountName = document.getElementById('accountName').value
    const passWord = document.getElementById('passWord').value
    console.log('dasf')
    if (accountName == '' || passWord == '') {
        console.log('fff    ')
        document.getElementById('output').className = 'text-warning text-center py-3'
        document.getElementById('output').innerHTML = accountName == '' && passWord == '' ? 'Please fill in Account Name & Password' : accountName == '' ? 'Please fill in your Account Name' : 'Please fill in your Password'
    } else {
        data = JSON.parse(localStorage.getItem('data'))
        console.log(data)
        if (data == null) {
            document.getElementById('output').className = 'text-warning text-center py-3'
            document.getElementById('output').innerHTML = 'Can not find your Account';
        } else {
            let check = true;
            data.forEach(acc => {
                if (acc.accountName == accountName) {
                    const account = new Account(acc.accountName, acc.firstName, acc.lastName, acc.email, acc.passWord, data)
                    game.logIn(true, account)
                    game.createlobby()
                    check = false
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

    if (e.target.value == 'yes') {
        game.playerLifes = 6
        
        //game.createNavbar('game')
        game.refreshContainer()
        game.createCanvas()
        game.drawCanvas()
        game.createBricks(game.randomNumGen)
        console.log(game.bricks ,game.brickCount ,game.playerLifes)
        
        //16.67 ms = 60 fps
        game.drawGame(16.67)


       
        //game = new Game()
       
    } else {
        //game.cleanCanvas()
        game.createlobby()
    }
    e.preventDefault()
}

function graphicHandler(e) {
    if (e.target.id == "sb") {
        if (e.target.value == "on") {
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
        if (e.target.value == "on") {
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
        if (e.target.value == "on") {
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
    }
    e.preventDefault()
}

function getLobbyHandler(e) {
  // game.cleanCanvas()
    game.createlobby()
    e.preventDefault();
}