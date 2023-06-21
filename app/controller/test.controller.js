_onInit();

function _onInit () {
    _initCategories();
    _initGames();
}

function _initCategories () {
    let path    = "/categories";

    getRequest(path, "").then( function(output){
        let oSelect     = document.getElementById("createGameCategory"),
            oEditSelect = document.getElementById("editGameCategory"),
            oOption;

        if (output.status >= 300) {
            console.log(output.message);
        } else {
            console.log(output.message);
            output.data.forEach(e => {
                oOption             = document.createElement("option");
                oOption.innerHTML   = e.categoryName;
                oOption.value       = e.categoryID;
                oSelect.appendChild(oOption);
                oOption             = document.createElement("option");
                oOption.innerHTML   = e.categoryName;
                oOption.value       = e.categoryID;
                oEditSelect.appendChild(oOption);
            });
        }
    });
}

function _initGames () {
    let path    = "/games";

    getRequest(path, "").then( function(output){
        let oTable  = document.getElementById("tableGames"),
            data    = output.data,
            oTr,
            oObject,
            oButton;

        if (output.status >= 300) {
            console.log(output.message);
        } else {
            oTable.innerHTML    = "";
            oTr                 = document.createElement("tr");
            oTable.appendChild(oTr);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Name";
            oTr.appendChild(oObject);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Category";
            oTr.appendChild(oObject);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Price";
            oTr.appendChild(oObject);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Actions";
            oObject.colSpan     = "2";
            oTr.appendChild(oObject);

            for (let i = 0; i < data.length; i++) {
                oTr                 = document.createElement("tr");
                oTr.id              = "tableGamesRow-" + i;
                oTable.appendChild(oTr);
                oObject             = document.createElement("td");
                oObject.innerHTML   = data[i].gameName;
                oTr.appendChild(oObject);
                oObject             = document.createElement("td");
                oObject.innerHTML   = data[i].categoryName;
                oTr.appendChild(oObject);
                oObject             = document.createElement("td");
                oObject.innerHTML   = data[i].gamePrice + " €";
                oTr.appendChild(oObject);
                oTr.appendChild(oObject);
                oObject             = document.createElement("td");
                oTr.appendChild(oObject);
                oButton             = document.createElement("button");
                oButton.onclick     = function(){onPressEditGame(data[i].gameID)};
                oButton.innerHTML   = "Edit"
                oObject.appendChild(oButton);
                oButton             = document.createElement("button");
                oButton.onclick     = function(){onPressDeleteGame(data[i].gameID)};
                oButton.innerHTML   = "Delete"
                oObject.appendChild(oButton);
            }
        }
    });
}

function onPressFilterGames () {
    let path    = "/games",
        filter  = "onlyActionAdvGames";

    getRequest(path, filter).then( function(output){
        let oTable  = document.getElementById("tableGames"),
            data    = output.data,
            oTr,
            oObject,
            oButton;

        if (output.status >= 300) {
            let allTds = document.getElementsByTagName("td");
            while (allTds.length > 0) {
                // allTds[i].innerHTML = "";
                allTds[0].remove();
            };
            console.log(output.message);
        } else {
            oTable.innerHTML    = "";
            oTr                 = document.createElement("tr");
            oTable.appendChild(oTr);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Name";
            oTr.appendChild(oObject);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Category";
            oTr.appendChild(oObject);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Price";
            oTr.appendChild(oObject);
            oObject             = document.createElement("th");
            oObject.innerHTML   = "Actions";
            oObject.colSpan     = "2";
            oTr.appendChild(oObject);

            for (let i = 0; i < data.length; i++) {
                oTr                 = document.createElement("tr");
                oTr.id              = "tableGamesRow-" + i;
                oTable.appendChild(oTr);
                oObject             = document.createElement("td");
                oObject.innerHTML   = data[i].gameName;
                oTr.appendChild(oObject);
                oObject             = document.createElement("td");
                oObject.innerHTML   = data[i].categoryName;
                oTr.appendChild(oObject);
                oObject             = document.createElement("td");
                oObject.innerHTML   = data[i].gamePrice + " €";
                oTr.appendChild(oObject);
                oTr.appendChild(oObject);
                oObject             = document.createElement("td");
                oTr.appendChild(oObject);
                oButton             = document.createElement("button");
                oButton.onclick     = function(){onPressEditGame(data[i].gameID)};
                oButton.innerHTML   = "Edit"
                oObject.appendChild(oButton);
                oButton             = document.createElement("button");
                oButton.onclick     = function(){onPressDeleteGame(data[i].gameID)};
                oButton.innerHTML   = "Delete"
                oObject.appendChild(oButton);
            }
        }
    });
}

function onPressRegister () {
    let username        = document.getElementById("registerUsername").value,
        password        = document.getElementById("registerPassword").value,
        passwordRepeat  = document.getElementById("registerPasswordRepeat").value,
        path            = "/register";
        data            = {
            username: username,
            password: password,
            passwordRepeat: passwordRepeat
        };

    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            console.log(output.message);
        }
    });
}

function onPressLogin () {
    let username        = document.getElementById("loginUsername").value,
        password        = document.getElementById("loginPassword").value,
        path            = "/login";
        data            = {
            username, password
        };

    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            let expireDate = new Date();

            expireDate.setDate(expireDate.getDate() + 7);
            console.log(output.message);
            document.cookie = "token=" + output.token + "; expires=" + expireDate;
        }
    });
}

function onPressLogout () {
    let expireDate  = new Date();

    expireDate.setDate(expireDate.getDate() - 1);
    document.cookie = "token= ; expires=" + expireDate;
}

function onPressSeeUserName () {
    let path            = "/username";

    getRequest(path, "").then( function(output){
        let usernameElement = document.getElementById("usernameDisplay");

        if (output.status >= 300) {
            console.log(output.message);
            usernameElement.innerHTML = output.message;
        } else {
            console.log(output.message);
            usernameElement.innerHTML = output.username;
        }
    });
}

function onPressCreateGame () {
    let cName       = document.getElementById("createGameName").value,
        cCategory   = parseFloat(document.getElementById("createGameCategory").value),
        cPrice      = document.getElementById("createGamePrice").value,
        path        = "/games",
        data        = {
            gameName: cName,
            gameCategoryID: cCategory,
            gamePrice: cPrice
        };

    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            console.log(output.message);
            _initGames();
        }
    });
}

function onPressEditGame (gameID) {
    let path = "/game/" + gameID;

    getRequest(path, "").then( function(output){
        let eID         = document.getElementById("editGameID"),
            eName       = document.getElementById("editGameName"),
            eCategory   = document.getElementById("editGameCategory"),
            ePrice      = document.getElementById("editGamePrice");

        if (output.status >= 300) {
            console.log(output.message);
        } else {
            eID.innerHTML   = output.data[0].gameID;
            eName.value     = output.data[0].gameName;
            eCategory.value = output.data[0].categoryID;
            ePrice.value    = output.data[0].gamePrice;
        }
    });
}

function onPressDeleteGame (gameID) {
    let path = "/game/" + gameID;

    deleteRequest(path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            _initGames();
        }
    });
}

function onPressSaveEditGame () {
    let eID         = parseFloat(document.getElementById("editGameID").innerHTML),
        eName       = document.getElementById("editGameName").value,
        eCategory   = parseFloat(document.getElementById("editGameCategory").value),
        ePrice      = parseFloat(document.getElementById("editGamePrice").value),
        path        = "/game/" + eID,
        data        = {
            gameName: eName,
            gameCategoryID: eCategory,
            gamePrice: ePrice
        };

    updateRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            _initGames();
        }
    });
}