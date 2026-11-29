let startbtn = document.getElementById("newadv");
let continuebtn = document.getElementById("continue");
let settingbtn = document.getElementById("setting");
let notifytimer;
let choosenclass = null;
let playerturn = true;
//char
let player = null;
let battleactive = false;
let defending = false;
let xp = 0;
let gold = 0;
let warrior_stats = {
    hp: 150, mana: 30, attack: 25
};
let mage_stats = {
    hp: 80, mana: 120, attack: 35
};
let archer_stats = {
    hp: 110, mana: 60, attack: 30
};
//enemy
let forestslimeenemy = {
    name: "forest slime", hp: 80, attack: 8, reward: 20, gold: 10, level: 1
};

function logicloop() {
    startbtn.addEventListener("click", function() {
        document.getElementById("mainmenu").style.display = "none"; //main to adv
        document.getElementById("adventurescreen").style.display = "block";
        updatebackbtn();
    });

    continuebtn.addEventListener("click", function() {
        document.getElementById("mainmenu").style.display = "none"; //main to cont
        document.getElementById("continuescreen").style.display = "block";
        updatebackbtn();
        notify("no saved game yet :(")
    });

    settingbtn.addEventListener("click", function() {
        document.getElementById("mainmenu").style.display = "none"; //main to setting
        document.getElementById("settingscreen").style.display = "block";
        updatebackbtn();
    });

    document.getElementById("backbutton").addEventListener("click", function() {
        battleactive = false;
        document.getElementById("mainmenu").style.display = "block";
        document.getElementById("adventurescreen").style.display = "none";
        document.getElementById("continuescreen").style.display = "none";
        document.getElementById("settingscreen").style.display = "none";
        document.getElementById("forest").style.display = "none";
        //document.getElementById("characterselect").style.display = "block";
        document.getElementById("rmatforest").style.display = "block";
        document.getElementById("battlescreen").style.display = "none";
        updatebackbtn();
    });

    document.getElementById("chosewarrior").addEventListener("click", function() {
        choosenclass = "warrior"
        document.getElementById("characterresult").textContent = "your choosen character: warrior";
        document.getElementById("chosewarrior").style.border = "5px solid gold";
        document.getElementById("chosemage").style.border = "2px solid green";
        document.getElementById("chosearcher").style.border = "2px solid green";
        document.getElementById("warriordesc").style.color = "blue";
        document.getElementById("magedesc").style.color = "";
        document.getElementById("archerdesc").style.color = "";
    });
    document.getElementById("chosemage").addEventListener("click", function() {
        choosenclass = "mage"
        document.getElementById("characterresult").textContent = "your choosen character: mage";
        document.getElementById("chosemage").style.border = "5px solid gold";
        document.getElementById("chosearcher").style.border = "2px solid green";
        document.getElementById("chosewarrior").style.border = "2px solid green";
        document.getElementById("magedesc").style.color = "blue";
        document.getElementById("warriordesc").style.color = "";
        document.getElementById("archerdesc").style.color = "";
    });
    document.getElementById("chosearcher").addEventListener("click", function() {
        choosenclass = "archer"
        document.getElementById("characterresult").textContent = "your choosen character: archer";
        document.getElementById("chosearcher").style.border = "5px solid gold";
        document.getElementById("chosemage").style.border = "2px solid green";
        document.getElementById("chosewarrior").style.border = "2px solid green";
        document.getElementById("archerdesc").style.color = "blue";
        document.getElementById("warriordesc").style.color = "";
        document.getElementById("magedesc").style.color = "";
    }); 
}
logicloop();

function updatebackbtn() {
    if (document.getElementById("mainmenu").style.display !== "none") {
        document.getElementById("backbutton").style.display = "none";
    } else {
        document.getElementById("backbutton").style.display = "block";
    }
}
updatebackbtn();

function notify(message) {
    let notification = document.getElementById("notification");
    let notificationtext = document.getElementById("notificationtext");
    notification.style.display = "block";

    notificationtext.textContent = message;

    clearTimeout(notifytimer);
    notifytimer = setTimeout(function() {
        notification.style.display = "none";
        notificationtext.textContent = "";
    }, 1000);
}


function startadventure() {
    if (choosenclass === null) {
        notify("you havent chose any character yet!");
        return;
    }

    if (choosenclass === "warrior") {
        player = {...warrior_stats};
    } else if (choosenclass === "mage") {
        player = {...mage_stats};
    } else if (choosenclass === "archer") {
        player = {...archer_stats};
    }

    let name;

    if (choosenclass === "mage") {
        name = "mage";
    } else if (choosenclass === "warrior") {
        name = "warrior";
    } else {
        name = "archer";
    }

    document.getElementById("rmatforest").style.display = "none";
    document.getElementById("forest").style.display = "block";
    document.getElementById("battlescreen").style.display = "none";
    document.getElementById("playerinfo").textContent = name + " | HP: " + player.hp + ", attack: " + player.attack;
}

//call explorebtn 
function startbattle() {
    if (player === null) {
        return;
    }

    forestslimeenemy.hp = 80;
    battleactive = true;
    playerturn = true;
    defending = false;

    if (choosenclass === "warrior") {
        player.hp = 150;
    } else if (choosenclass === "mage") {
        player.hp = 80;
    } else {
        player.hp = 110;
    }

    document.getElementById("battlelog").textContent = "a forest slime appears!";
    document.getElementById("forest").style.display = "none";
    document.getElementById("battlescreen").style.display = "block";

    updatebattle();
    disableattackbtn(true);
}

function endbattle() {
    battleactive = false;
    document.getElementById("battlescreen").style.display = "none";
    document.getElementById("forest").style.display = "block";
}

function updatebattle() {
    document.getElementById("playername").textContent = choosenclass + " | " + player.hp + "HP";
    document.getElementById("monstername").textContent = forestslimeenemy.name + " | " + forestslimeenemy.hp + "HP";
}

function attackenemy() {
    if (!battleactive || !playerturn) return;
    playerturn = false;

    forestslimeenemy.hp -= player.attack;
    document.getElementById("battlelog").textContent = "you dealt " + player.attack + " damage to forest slime!";
    updatebattle();

    if (checkbattle()) return;
    setTimeout(enemyattack, 600);
    disableattackbtn(false);
}

function defend() {
    if (!battleactive || !playerturn) return;
    playerturn = false;
    defending = true;
    document.getElementById("battlelog").textContent = "you are defending!";
    setTimeout(enemyattack, 600);
    disableattackbtn(false);
}

function enemyattack() {
    if (!battleactive) return;

    let damage = forestslimeenemy.attack;
    if (defending) {
        damage = Math.floor(damage / 2);
        defending = false; //experiment
    }

    player.hp -= damage;
    document.getElementById("battlelog").textContent += " the slime dealt " + damage + " damage!";
    updatebattle();

    if (checkbattle()) return;
    playerturn = true;
    disableattackbtn(true);
}

function run() {
    if  (!battleactive) return;
    endbattle();
    notify("you escaped the battle!");
}

function checkbattle() {
    if (forestslimeenemy.hp <= 0) {
        forestslimeenemy.hp = 0;
        battleactive = false;
        xp += forestslimeenemy.reward;
        gold += forestslimeenemy.gold;
        document.getElementById("battlelog").textContent = "victory! you earned " + forestslimeenemy.reward + " xp, " + forestslimeenemy.gold + " gold";
        updatebattle();
        setTimeout(endbattle, 1500);
        notify("you earned " + forestslimeenemy.reward + " xp, " + forestslimeenemy.gold + " gold");
        return true;
    }

    if (player.hp <= 0) {
        player.hp = 0;
        battleactive = false;
        document.getElementById("battlelog").textContent = "defeat! " + forestslimeenemy.name + " beats you";
        updatebattle();
        setTimeout(endbattle, 1500);
        notify("you got beaten by forest slime!")
        return true;
    }

    return false;
}

document.addEventListener("keydown", function(event) {
    if (document.getElementById("battlescreen").style.display !== "block") return;
    if (event.key === "z") defend();
    if (event.key === "r") run();
});

//setting - bg
document.getElementById("bgcolor").addEventListener("change", function() {
    document.body.style.background = this.value;
    
    if (this.value === "#202020") {
        document.body.style.color = "grey";
    } else {
        document.body.style.color = "black";
    }
});

document.getElementById("textsize").addEventListener("change", function() {
    document.documentElement.style.fontSize = this.value;
});


function disableattackbtn(value) {
    playerturn = value;
    document.getElementById("attackbtn").disabled = !value;
}