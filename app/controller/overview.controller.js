
_onInit();

function _onInit () {
    addContentD();
}

function openCreateCatDialog() {
    document.getElementById('createCatDialog').showModal();
}

function openCreateDevDialog() {
    document.getElementById('createDevDialog').showModal();
    let oSelect         = document.getElementById("categorySelect");
    oSelect.innerHTML   = "";
    window.diehEditDevices = [];
    getRequest("/categories", 0).then( function(output){
        if (output.status >= 300) {
            alert("Error in function 'onCreateDevice()'");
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
        }
    })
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
                cCell.style.backgroundColor = "rgba(238, 238, 238, 0.945)";
                cCell.style.textAlign = "left";
                cCell.style.paddingLeft = "3%";
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cCell.innerHTML = oData[i].bruttoVK + "€";
                cCell.style.backgroundColor = "rgba(238, 238, 238, 0.945)";
                cCell.style.textAlign = "right";
                cCell.style.paddingRight = "3%";
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cCell.style.backgroundColor = "transparent";
                cRow.appendChild(cCell);
                cButton.setAttribute("class", "fa-solid fa-pen buttonMain");
                cButton.onclick = function(){onOpenEditDevice(oData[i].geraetID)};
                cCell.appendChild(cButton);
                cButton = document.createElement("button");
                cButton.setAttribute("class", "fa-regular fa-trash-can buttonMain");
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
                cCell.style.backgroundColor = "rgba(238, 238, 238, 0.945)";
                cCell.style.textAlign = "left";
                cCell.style.paddingLeft = "3%";
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cCell.innerHTML = oData[i].username;
                cCell.style.backgroundColor = "rgba(238, 238, 238, 0.945)";
                cCell.style.textAlign = "right";
                cCell.style.paddingLeft = "3%";
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cCell.style.backgroundColor = "transparent";
                cRow.appendChild(cCell);
                cButton.setAttribute("class", "fa-solid fa-pen buttonMain");
                cButton.onclick = function(){onOpenEditUser(oData[i].username)};
                cCell.appendChild(cButton);
                cButton = document.createElement("button");
                cButton.setAttribute("class", "fa-regular fa-trash-can buttonMain");
                cButton.onclick = function(){onRemoveUser(oData[i].username)};
                cCell.appendChild(cButton);
            }
        }
    });
}

function addContentC () {
    let path = "/categories";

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
                cCell.innerHTML = oData[i].kategorieName;
                cCell.style.backgroundColor = "rgba(238, 238, 238, 0.945)";
                cCell.style.textAlign = "left";
                cCell.style.paddingLeft = "3%";
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cRow.appendChild(cCell);
                cButton.setAttribute("class", "fa-solid fa-pen buttonMain");
                cButton.onclick = function(){onOpenEditCategory(oData[i].kategorieID)};
                cCell.appendChild(cButton);
                cButton = document.createElement("button");
                cButton.setAttribute("class", "fa-regular fa-trash-can buttonMain");
                cButton.onclick = function(){onRemoveCategory(oData[i].kategorieID)};
                cCell.appendChild(cButton);
            }
        }
    });
}

function addContentO () {
    let path = "/orders";

    getRequest(path, "all").then( function(output){

        if (output.status >= 300) {
            console.log(output.message);
        } else {
            let oTable = document.getElementById("contentOverviewTable"),
                oData = output.data;

            oTable.innerHTML = "";

            for (let i = 0; i < oData.length; i++) {
                let cRow = document.createElement('tr'),
                    cCell = document.createElement("td"),
                    cSelect,
                    cOption,
                    cButton = document.createElement("button");

                oTable.appendChild(cRow);
                cCell.innerHTML = "#" + oData[i].bestellungID + " - " + oData[i].firma + " (" + oData[i].firstName + " " + oData[i].lastName + ") - Bruttopreis:" + oData[i].bBruttoVK.toFixed(2) + "€";
                cCell.style.backgroundColor = "rgba(238, 238, 238, 0.945)";
                cCell.style.textAlign = "left";
                cRow.appendChild(cCell);
                cCell = document.createElement("td");
                cCell.style.backgroundColor = "rgba(238, 238, 238, 0.945)";
                cCell.style.textAlign = "right";
                cCell.style.paddingRight = "3%";
                cRow.appendChild(cCell);
                cSelect = document.createElement("select");
                cSelect.id = "orderStatusSelect_" + oData[i].bestellungID;
                cSelect.onchange = function(){onChangeOrderStatus(oData[i].bestellungID);};
                cSelect.setAttribute("class", "selectMain")
                cCell.appendChild(cSelect);
                for (let iStatusSelect = 0; iStatusSelect <= 7; iStatusSelect++) {
                    cOption             = document.createElement("option");
                    cOption.value       = iStatusSelect;
                    cOption.innerHTML   = convertOrderStatusToText(iStatusSelect);
                    cSelect.appendChild(cOption);
                }
                cSelect.value = oData[i].status;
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
            addContentO();
            break;
        case "Kategorien":
            addContentC();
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
            
            // alert(output.message);
            onCreateCatDialogClose();
        }
    });
}

function onCreateDevice () {
    
    let kategorieID     = document.getElementById("categorySelect").value,
        geraetName      = document.getElementById("deviceName").value,
        hersteller      = document.getElementById("producerName").value,
        nettoEK         = document.getElementById("nettoEK").value,
        nettoVK         = document.getElementById("nettoVK").value,
        path            = "/device";
        data            = {
            kategorieID: kategorieID,
            geraetName: geraetName,
            hersteller: hersteller,
            nettoEK: nettoEK,
            nettoVK: nettoVK
        };
        
    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
            
            alert(output.message);
        } else {
            console.log(output.message);
            
            // alert(output.message);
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
            // alert(output.message);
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
            let devicePropertiesTable   = document.getElementById("editDevicePropertiesTable");
            devicePropertiesTable.innerHTML = "";
            getRequest("/device", dID).then( function(output){
                let deviceName              = document.getElementById("editDeviceName"),
                    deviceCategory          = document.getElementById("editDeviceCategory"),
                    deviceProducer          = document.getElementById("editDeviceProducer"),
                    devicePurchPriceNetto   = document.getElementById("editDevicePPrice"),
                    deviceSellPriceNetto    = document.getElementById("editDeviceSPriceN"),
                    deviceSellPriceMwst     = document.getElementById("editDeviceSPriceMwst"),
                    deviceSellPriceBrutto   = document.getElementById("editDeviceSPriceB"),
                    newTRow,
                    newTCell,
                    newInput;
        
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

                    // Properties
                    devicePropertiesTable.innerHTML = "";
                    newTRow = document.createElement("tr");
                    devicePropertiesTable.appendChild(newTRow);
                    newTCell = document.createElement("th");
                    newTCell.innerHTML = "Eigenschaft";
                    newTRow.appendChild(newTCell);
                    newTCell = document.createElement("th");
                    newTCell.innerHTML = "Wert";
                    newTRow.appendChild(newTCell);
                    window.diehEditDevices.properties.forEach(e => {
                        newTRow = document.createElement("tr");
                        devicePropertiesTable.appendChild(newTRow);
                        newTCell = document.createElement("th");
                        newTCell.innerHTML = e.eigenschaft;
                        newTRow.appendChild(newTCell);
                        newTCell = document.createElement("th");
                        newTRow.appendChild(newTCell);
                        newInput = document.createElement("input");
                        if (e.wert === null) {
                            newInput.value = "";
                            newInput.id = "editDeviceValue_p_" + e.eigenschaftID;
                            newInput.onchange = function(){editDeviceCacheValue("p", e.eigenschaftID);}
                        } else {
                            newInput.value = e.wert;
                            newInput.id = "editDeviceValue_v_" + e.wertID;
                            newInput.onchange = function(){editDeviceCacheValue("v", e.wertID);}
                        }
                        newTCell.appendChild(newInput);
                    });
                }
            });
        }
    });
}

function editDeviceCacheValue (type, id) {
    let wVar;
    if (type === "p") {
        if (!window.diehEditDevicesCreateValues) {
            window.diehEditDevicesCreateValues = [];
        }
        wVar = window.diehEditDevicesCreateValues;
    } else {
        if (!window.diehEditDevicesUpdateValues) {
            window.diehEditDevicesUpdateValues = [];
        }
        wVar = window.diehEditDevicesUpdateValues;
    }
    let objID = "editDeviceValue_" + type + "_" + id;
    if (!wVar.find(fe => fe.id === id)) {
        wVar.push({
            id: id,
            objID: objID
        });
    }
}

function onSaveEditDevices () {
    let path                    = "/device/" + window.diehEditDevices.geraetID,
        data,
        vPath,
        vData,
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
    },
    updateRequest(data, path).then( function(output){
        if (output.status >= 300) {
            alert(output.message);
        } else {
            // alert(output.message);
            onCancelEditDevices();
            addContentD();
        }
    });

    vPath = "/value";
    if (window.diehEditDevicesCreateValues) {
        window.diehEditDevicesCreateValues.forEach(ve => {
            vData = {
                eigenschaftID: ve.id,
                geraetID: window.diehEditDevices.geraetID,
                wert: document.getElementById(ve.objID).value
            }
            postRequest(vData, vPath).then( function(output){
                if (output.status >= 300) {
                    alert(output.message);
                } else {
                    // alert(output.message);
                }
            });
        });
    }
    window.diehEditDevicesCreateValues = [];
    if (window.diehEditDevicesUpdateValues) {
        window.diehEditDevicesUpdateValues.forEach(ve => {
            vPath = "/value/" + ve.id;
            vData = {
                wert: document.getElementById(ve.objID).value
            }
            updateRequest(vData, vPath).then( function(output){
                if (output.status >= 300) {
                    alert(output.message);
                } else {
                    // alert(output.message);
                }
            });
        });
    }
    window.diehEditDevicesUpdateValues = [];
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
            // alert(output.message);
            addContentU();
        }
    });
}

// Edit User
function onOpenEditUser (uID) {
    let path = "/user/" + uID;
    document.getElementById("editUserDialog").showModal();
    window.diehEditUsers = [];
    getRequest(path, "").then( function(output){
        let title = document.getElementById("editUserTitle"),
            fName = document.getElementById("editUserFirstName"),
            lName = document.getElementById("editUserLastName"),
            company = document.getElementById("editUserCompanyName"),
            discount = document.getElementById("editUserDiscount"),
            isAdmin = document.getElementById("editUserIsAdmin");

        if (output.status >= 300) {
            alert(output.message);
        } else {
            let dPath = "/devices";

            getRequest(dPath, output.data[0].uuid).then( function(dOutput){
                let dTable = document.getElementById("editUsersDevicesTable");
                dTable.innerHTML = "";
                if (dOutput.status >= 300) {
                    alert(dOutput.message);
                } else {
                    let dData = dOutput.data,
                        dRow,
                        dCell,
                        dInput;
                    
                    dData.forEach(de => {
                        dRow  = document.createElement("tr");
                        dTable.appendChild(dRow);
                        dCell = document.createElement("td");
                        dRow.appendChild(dCell);
                        dInput = document.createElement("input");
                        dInput.type = "checkbox";
                        dInput.checked = de.selected;
                        dInput.id = "editUsersDevices_" + de.geraetID;
                        dInput.onchange = function(){onChangeDevicesForUsers(de.geraetID, de.selected);}
                        dCell.appendChild(dInput);
                        dCell = document.createElement("td");
                        dCell.innerHTML = de.kategorieName + " - " + de.geraetName + " (" + de.hersteller + ")"
                        dRow.appendChild(dCell);
                    });
                }
            });
            window.diehEditUsers    = output.data[0];
            let oData               = window.diehEditUsers;
            title.innerHTML         = "User " + oData.username + " bearbeiten";
            fName.value             = oData.firstName;
            lName.value             = oData.lastName;
            company.value           = oData.firma;
            discount.value          = oData.kundenrabatt;
            isAdmin.checked         = oData.isAdmin;
        }
    })
}

function onChangeDevicesForUsers (id, existingDevice) {
    let wVar,
        objID = "editUsersDevices_" + id;

    if (existingDevice) {
        if (!window.diehEditUsersDevicesUpdate) {
            window.diehEditUsersDevicesUpdate = [];
        }
        wVar = window.diehEditUsersDevicesUpdate;

    } else {
        if (!window.diehEditUsersDevicesCreate) {
            window.diehEditUsersDevicesCreate = [];
        }
        wVar = window.diehEditUsersDevicesCreate;
    }

    if (!wVar.find(fe => fe.id === id)) {
        wVar.push({
            id: id,
            objID: objID
        });
    }
}

function onCancelEditUser () {
    document.getElementById("editUserDialog").close();
}

function onSaveEditUser () {
    let path = "/user/" + window.diehEditUsers.username,
        dPath,
        dData,
        fName = document.getElementById("editUserFirstName"),
        lName = document.getElementById("editUserLastName"),
        company = document.getElementById("editUserCompanyName"),
        discount = document.getElementById("editUserDiscount"),
        isAdmin = document.getElementById("editUserIsAdmin"),
        data;

    data = {
        firstName: fName.value,
        lastName: lName.value,
        firma: company.value,
        kundenrabatt: discount.value,
        isAdmin: isAdmin.checked
    }
    updateRequest(data, path).then( function(output){
        if (output.status >= 300) {
            alert(output.message);
        } else {
            // alert(output.message);
            onCancelEditUser();
            addContentU();
        }
    });
    if (window.diehEditUsersDevicesUpdate) {
        window.diehEditUsersDevicesUpdate.forEach(de => {
            if (!document.getElementById(de.objID).checked) {
                dPath = "/usersgeraete/" + de.id + "/" + window.diehEditUsers.uuid;
                deleteRequest(dPath).then( function(output){
                    if (output.status >= 300) {
                        alert(output.message);
                    } else {
                        // alert(output.message);
                    }
                });
            }
        });
    }
    window.diehEditUsersDevicesUpdate = [];
    dPath = "/usersgeraete";
    if (window.diehEditUsersDevicesCreate) {
        window.diehEditUsersDevicesCreate.forEach(de => {
            if (document.getElementById(de.objID).checked) {
                dData = {
                    geraetID: de.id,
                    uuid: window.diehEditUsers.uuid,
                }
                postRequest(dData, dPath).then( function(output){
                    if (output.status >= 300) {
                        alert(output.message);
                    } else {
                        // alert(output.message);
                    }
                });
            }
        });
    }
    window.diehEditUsersDevicesCreate = [];
}

// Remove Category
function onRemoveCategory (cID) {
    let path = "/category/" + cID;

    deleteRequest(path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
        } else {
            // alert(output.message);
            addContentC();
        }
    });
}

// Edit Category
function onOpenEditCategory (cID) {
    let path  = "/category/" + cID,
        pPath = "/properties/" + cID;
    document.getElementById("editCategoryDialog").showModal();
    window.diehEditCategory = [];
    getRequest(path, "").then( function(output){
        let categoryName = document.getElementById("editCategoryName");
        
        if (output.status >= 300) {
            alert(output.message);
        } else {
            let pTable  = document.getElementById("editCategoryPropertiesTable"),
                    pRow,
                    pCell,
                    pInput;
                
                pTable.innerHTML = "";
                pRow = document.createElement("tr");
                pTable.appendChild(pRow);
                pCell = document.createElement("th");
                pCell.innerHTML = "Eigenschaft";
                pRow.appendChild(pCell);
            getRequest(pPath, "").then( function(cOutput){
                if (cOutput.status >= 300) {
                    alert(cOutput.message);
                } else {
                    let cData = cOutput.data;
                    cData.forEach(ce => {
                        pRow = document.createElement("tr");
                        pTable.appendChild(pRow);
                        pCell = document.createElement("td");
                        pRow.appendChild(pCell);
                        pInput = document.createElement("input");
                        pInput.id = "editCategoryProperty_" + ce.eigenschaftID;
                        pInput.onchange = function(){onChangePropertyFromCategory(ce.eigenschaftID);}
                        pInput.value = ce.eigenschaft
                        pCell.appendChild(pInput);
                    });
                }
            });
            window.diehEditCategory = output.data[0];
            let oData               = window.diehEditCategory;
            categoryName.value      = oData.kategorieName;
        }
    });
}

function onChangePropertyFromCategory (id) {
    let wVar,
        objID = "editCategoryProperty_" + id;

    if (!window.diehEditCategoriesEditProperties) {
        window.diehEditCategoriesEditProperties = [];
    }
    wVar = window.diehEditCategoriesEditProperties;
    if (!wVar.find(fe => fe.id === id)) {
        wVar.push({
            id: id,
            objID: objID
        });
    }
}

function onAddNewPropertyToCategory () {
    let pTable  = document.getElementById("editCategoryPropertiesTable"),
        pRow,
        pCell,
        pInput,
        nextRowID = "editCategoryProperty_new_" + (pTable.rows.length + 1),
        wVar;
    
    if (!window.diehEditCategoriesNewProperties) {
        window.diehEditCategoriesNewProperties = [];
    }
    wVar = window.diehEditCategoriesNewProperties;
    pRow = document.createElement("tr");
    pTable.appendChild(pRow);
    pCell = document.createElement("td");
    pRow.appendChild(pCell);
    pInput = document.createElement("input");
    pInput.id = nextRowID
    pCell.appendChild(pInput);
    wVar.push({
        objID: nextRowID
    });
}

function onCancelEditCategory () {
    document.getElementById("editCategoryDialog").close();
}

function onSaveEditCategory () {
    let path         = "/category/" + window.diehEditCategory.kategorieID,
        pPath,
        pData,
        categoryName = document.getElementById("editCategoryName").value,
        data;

    data = {
        kategorieName: categoryName
    }
    updateRequest(data, path).then( function(output){
        if (output.status >= 300) {
            alert(output.message);
        } else {
            onCancelEditCategory();
            addContentC();
        }
    });
    pPath = "/property";
    if (window.diehEditCategoriesNewProperties) {
        window.diehEditCategoriesNewProperties.forEach(pe => {
            if (  document.getElementById(pe.objID).value !== ""
               && document.getElementById(pe.objID).value !== null) {
                pData = {
                    eigenschaft: document.getElementById(pe.objID).value,
                    kategorieID: window.diehEditCategory.kategorieID
                }
                postRequest(pData, pPath).then( function(output){
                    if (output.status >= 300) {
                        alert(output.message);
                    } else {
                        // alert(output.message);
                    }
                });
            }
        });
    }
    if (window.diehEditCategoriesEditProperties) {
        window.diehEditCategoriesEditProperties.forEach(pe => {
            pPath = "/property/" + pe.id;
            if (  document.getElementById(pe.objID).value !== ""
               && document.getElementById(pe.objID).value !== null) {
                pData = {
                    eigenschaft: document.getElementById(pe.objID).value,
                    kategorieID: window.diehEditCategory.kategorieID
                }
                updateRequest(pData, pPath).then( function(output){
                    if (output.status >= 300) {
                        alert(output.message);
                    } else {
                        // alert(output.message);
                    }
                });
            } else {
                deleteRequest(pPath).then( function(output){
                    if (output.status >= 300) {
                        alert(output.message);
                    } else {
                        // alert(output.message);
                    }
                });
            }
        });
    }
    window.diehEditCategoriesEditProperties = [];
    window.diehEditCategoriesNewProperties = [];
}

function onChangeEditDeviceSPriceN () {
    let oNetto  = document.getElementById("editDeviceSPriceN").value,
        oMwst   = document.getElementById("editDeviceSPriceMwst"),
        oBrutto = document.getElementById("editDeviceSPriceB");

    oMwst.value     = parseFloat((parseFloat(oNetto)/100*19).toFixed(2));
    oBrutto.value   = parseFloat((parseFloat(oNetto)/100*119).toFixed(2));
}

function onChangeOrderStatus (oID) {
    let path = "/order/" + oID,
        data,
        cSelect = document.getElementById("orderStatusSelect_" + oID);

    data = {
        status: cSelect.value
    };
    updateRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
            alert(output.message);
        } else {
            addContentO();
        }
    });
}