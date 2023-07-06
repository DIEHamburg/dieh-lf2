
_onInit();

function _onInit () {
    addContentD();
}

function addContentD () {
    let path = "/devices";

    getRequest(path, "0").then( function(output){

        if (output.status >= 300) {
            console.log(output.message);
        } else {
            let oTable = document.getElementById("contentOverviewTable"),
                oData = output.data;

            oTable.innerHTML = "";

            for (let i = 0; i < oData.length; i++) {
                let cRow = document.createElement('tr'),
                    cCell = document.createElement("td"),
                    cButton = document.createElement("button");

                oTable.appendChild(cRow);
                cCell.innerHTML = oData[i].geraetName;
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cCell.innerHTML = oData[i].bruttoVK + "€";
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cRow.appendChild(cCell);
                cButton.innerHTML = "Bearbeiten"
                cButton.onclick = function(){onOpenEditDevice(oData[i].geraetID)};
                cCell.appendChild(cButton);
                cButton = document.createElement("button");
                cButton.innerHTML = "Löschen"
                cButton.onclick = function(){onRemoveDevice(oData[i].geraetID)};
                cCell.appendChild(cButton);
            }
        }
    });
}

function addContentU () {
    let path = "/users";

    getRequest(path, "0").then( function(output){

        if (output.status >= 300) {
            console.log(output.message);
        } else {
            let oTable = document.getElementById("contentOverviewTable"),
                oData = output.data;

            oTable.innerHTML = "";

            for (let i = 0; i < oData.length; i++) {
                let cRow = document.createElement('tr'),
                    cCell = document.createElement("td"),
                    cButton = document.createElement("button");

                oTable.appendChild(cRow);
                cCell.innerHTML = oData[i].firstName + " " + oData[i].lastName;
                if (oData[i].firma !== null && oData[i].firma !== "") {
                    cCell.innerHTML = cCell.innerHTML + " (" + oData[i].firma + ")";
                }
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cCell.innerHTML = oData[i].username;
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cRow.appendChild(cCell);
                cButton.innerHTML = "Bearbeiten"
                cButton.onclick = function(){onOpenEditUser(oData[i].username)};
                cCell.appendChild(cButton);
                cButton = document.createElement("button");
                cButton.innerHTML = "Löschen"
                cButton.onclick = function(){onRemoveUser(oData[i].username)};
                cCell.appendChild(cButton);
            }
        }
    });
}

function onSelectOption () {
    let oSelect = document.getElementById("optionSelect");

    switch (oSelect.value) {
        case "Kunden":
            addContentU();
            break;
        case "Geräte":
            addContentD();
            break;
        case "Bestellungen":
            // Not yet included
            break;
    }
}

function onRemoveDevice (dID) {

}

function onOpenEditDevice (dID) {

}

function onRemoveUser (uID) {

}

function onOpenEditUser (uID) {

}