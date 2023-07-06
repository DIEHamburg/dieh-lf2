
_onInit();

function _onInit () {
    addContentD();
}
function openCreateCatDialog() {
    document.getElementById('createCatDialog').showModal();
}
function openCreateDevDialog() {
    document.getElementById('createDevDialog').showModal();
}
function onCreateCatDialogClose() {
    onDialogClose('createCatDialog');
    document.getElementById("categoryName").value = "";
}
function onCreateDevDialogClose() {
    onDialogClose('createDevDialog');
    document.getElementById("deviceName").value = "";
    document.getElementById("producerName").value = "";
    document.getElementById("nettoEK").value = "";
    document.getElementById("nettoVK").value = "";
    document.getElementById("mwstVK").value = "";
    document.getElementById("bruttoVK").value = "";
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

function onCreateCategory () {
    let kategorieName   = document.getElementById("categoryName").value
        path            = "/category";
        data            = {
            kategorieName: kategorieName
        };
        
    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
            
            alert(output.message);
        } else {
            console.log(output.message);
            
            alert(output.message);
            onCreateCatDialogClose();
        }
    });
}

function onCreateDevice () {
    let kategorieID     = document.getElementById("categoryName").selected.kategorieID,
        geraetName      = document.getElementById("deviceName").value,
        hersteller      = document.getElementById("producerName").value,
        nettoEK         = document.getElementById("nettoEK").value,
        nettoVK         = document.getElementById("nettoVK").value,
        mwstVK          = document.getElementById("mwstVK").value,
        bruttoVK        = document.getElementById("bruttoVK").value
        path            = "/device";
        data            = {
            kategorieID: kategorieID,
            geraetName: geraetName,
            hersteller: hersteller,
            nettoEK: nettoEK,
            nettoVK: nettoVK,
            mwstVK: mwstVK,
            bruttoVK: bruttoVK
        };
        
    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
            
            alert(output.message);
        } else {
            console.log(output.message);
            
            alert(output.message);
            onCreateDevDialogClose();
        }
    });
}

// Remove User
function onRemoveDevice (dID) {
    let path = "/device/" + dID;

    deleteRequest(path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            addContentD();
            alert(output.message);
        }
    });
}

// Edit Device
function onOpenEditDevice (dID) {
    let oSelect         = document.getElementById("editDeviceCategory");
    oSelect.innerHTML   = "";
    document.getElementById("editDevicesDialog").showModal();
    window.diehEditDevices = [];
    getRequest("/categories", 0).then( function(output){
        if (output.status >= 300) {
            alert("Error in function 'onOpenEditDevice()'");
        } else {
            window.diehAllCategories = output.data;
	        let oOption     = document.createElement("option");
            oOption.value   = 0;
            oSelect.appendChild(oOption);
            window.diehAllCategories.forEach(e => {
                oOption           = document.createElement("option");
                oOption.value     = e.kategorieID;
                oOption.innerHTML = e.kategorieName;
                oSelect.appendChild(oOption);
            });
            getRequest("/device", dID).then( function(output){
                let deviceName              = document.getElementById("editDeviceName"),
                    deviceCategory          = document.getElementById("editDeviceCategory"),
                    deviceProducer          = document.getElementById("editDeviceProducer"),
                    devicePurchPriceNetto   = document.getElementById("editDevicePPrice"),
                    deviceSellPriceNetto    = document.getElementById("editDeviceSPriceN"),
                    deviceSellPriceMwst     = document.getElementById("editDeviceSPriceMwst"),
                    deviceSellPriceBrutto   = document.getElementById("editDeviceSPriceB");
        
                if (output.status >= 300) {
                    window.diehEditDevices          = "";
                    deviceName.value                = "";
                    deviceCategory.value            = "";
                    deviceCategory.innerHTML        = "";
                    deviceProducer.value        	= "";
                    devicePurchPriceNetto.value 	= "";
                    deviceSellPriceNetto.value  	= "";
                    deviceSellPriceMwst.value   	= "";
                    deviceSellPriceBrutto.value 	= "";
                    alert("Error in function 'onOpenEditDevice()'");
                } else {
                    window.diehEditDevices          = output.data[0];
                    let oData                       = window.diehEditDevices;
                    deviceName.value                = oData.geraetName;
                    deviceCategory.value            = oData.kategorieID;
                    deviceProducer.value        	= oData.hersteller;
                    devicePurchPriceNetto.value 	= oData.nettoEK;
                    deviceSellPriceNetto.value  	= oData.nettoVK;
                    deviceSellPriceMwst.value   	= oData.mwstVK;
                    deviceSellPriceBrutto.value 	= oData.bruttoVK;
                }
            });
        }
    });
}

function onSaveEditDevices () {
    let path = "/device/" + window.diehEditDevices.geraetID,
        data,
        deviceName              = document.getElementById("editDeviceName"),
        deviceCategory          = document.getElementById("editDeviceCategory"),
        deviceProducer          = document.getElementById("editDeviceProducer"),
        devicePurchPriceNetto   = document.getElementById("editDevicePPrice"),
        deviceSellPriceNetto    = document.getElementById("editDeviceSPriceN");

    data                        = {
        kategorieID: deviceCategory.value,
        geraetName: deviceName.value,
        hersteller: deviceProducer.value,
        nettoEK: devicePurchPriceNetto.value,
        nettoVK: deviceSellPriceNetto.value
    }
    updateRequest(data, path).then( function(output){
        if (output.status >= 300) {
            alert(output.message);
        } else {
            alert(output.message);
            onCancelEditDevices();
            addContentD();
        }
    });
}

function onCancelEditDevices () {
    document.getElementById("editDevicesDialog").close();
}

// Remove User
function onRemoveUser (uID) {
    let path = "/user/" + uID;

    deleteRequest(path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            alert(output.message);
            addContentU();
        }
    });
}

// Edit User
function onOpenEditUser (uID) {

}