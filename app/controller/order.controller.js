
_onInit();

function _onInit () {
    initOrderPage();
}

function initOrderPage () {
    getRequest("/categories", "personal").then( function(output){
        let oContainer  = document.getElementById("orderCategorySidebar"),
            oSidebar    = document.getElementById("orderCategorySidebar"),
            oObject;

        oContainer.innerHTML   = "";
        window.diehAllCategories = [];
        if (output.status >= 300) {
            alert("Error in function 'initOrderPage()'");
        } else {
            window.diehAllCategories = output.data;
            
            window.diehAllCategories.forEach(e => {
                oObject = document.createElement("button");
                oObject.setAttribute("class", convertCategoryToIcon(e.kategorieName));
                oObject.style.margin = "15% 0 15% 15%";
                oObject.style.padding = "15% 0";
                oObject.style.width = "60%";
                oObject.style.fontSize = "25px";
                oObject.onclick = function(){onSelectCategory(e.kategorieID)};
                oSidebar.appendChild(oObject);
                oObject = document.createElement("br");
                oSidebar.appendChild(oObject);
            });
            getActualOrder();
        }
    })
}

function getActualOrder () {
    const   queryString = window.location.search,
            urlParams   = new URLSearchParams(queryString),
            orderID = urlParams.get('id');
    getRequest("/order", orderID).then( function(output){
        let oMainContainer  = document.getElementById("orderCategoryMain"),
            oData;

        oMainContainer.innerHTML   = "";
        window.diehEditCurrOrder = [];
        if (output.status >= 300) {
            alert("Error in function 'initOrderPage()'");
        } else {
            window.diehEditCurrOrder = output.data;
            oData = window.diehEditCurrOrder;
            _initOverviewSidebar();
            onSelectCategory(window.diehAllCategories[0].kategorieID);
        }
    });
}

function _initOverviewSidebar () {
    let oData           = window.diehEditCurrOrder[0],
        oOverview        = document.getElementById("orderOverview"),
        lastCategory    = 0,
        dRow,
        dObj;

        oOverview.innerHTML = "";
        document.getElementById("orderOverviewNetto").innerHTML  = oData.bNettoVK + "€";
        document.getElementById("orderOverviewMwst").innerHTML   = oData.bMwstVK + "€";
        document.getElementById("orderOverviewBrutto").innerHTML = oData.bBruttoVK + "€";
        oData.geraete.forEach(de => {
        if (de.selected){
            if (de.kategorieID !== lastCategory) {
                dObj                = document.createElement("h4");
                dObj.innerHTML      = de.kategorieName;
                dObj.style.clear    = "both";
                oOverview.appendChild(dObj);
                lastCategory        = de.kategorieID;
            }
            dRow = document.createElement("div");
            dRow.style.width = "100%";
            dRow.style.clear = "both";
            oOverview.appendChild(dRow);
            dObj = document.createElement("p");
            dObj.innerHTML = de.menge;
            dObj.id = "positionCount_exist_" + de.geraetID;
            dObj.style.float = "left";
            dRow.appendChild(dObj);
            dObj = document.createElement("p");
            dObj.innerHTML = "x&nbsp" + de.geraetName;
            dObj.id = "positionName_exist_" + de.geraetID;
            dObj.style.float = "left";
            dRow.appendChild(dObj);
            dObj = document.createElement("i");
            dObj.style.display = "block"
            dObj.style.marginBlockStart = "1em"
            dObj.style.marginLeft = "1em"
            dObj.style.marginBlockEnd = "1em"
            dObj.onclick = function(){onRemoveExistPosition(de.geraetID)}
            dObj.className = "fa-solid fa-xmark";
            dObj.style.float = "right";
            dRow.appendChild(dObj);
            dObj = document.createElement("p");
            dObj.innerHTML = "€";
            dObj.style.float = "right";
            dRow.appendChild(dObj);
            dObj = document.createElement("p");
            dObj.innerHTML = (de.nettoVK * de.menge).toFixed(2);
            dObj.id = "positionPrice_exist_" + de.geraetID;
            dObj.style.float = "right";
            dRow.appendChild(dObj);
        }
    });
}

function onSelectCategory (catID) {
    let oContainer  = document.getElementById("orderCategoryMain"),
        oData       = window.diehEditCurrOrder,
        oCell,
        oInnerContainer,
        oInnerUl,
        categoryData,
        oTitle      = document.getElementById("orderCategoryTitle"),
        oCellObj;

    oContainer.innerHTML = "";
    categoryData = window.diehAllCategories.find(eFind => eFind.kategorieID === catID);
    oTitle.innerHTML = categoryData.kategorieName;
    oData[0].geraete.forEach(e => {
        if (e.kategorieID === catID) {
            oCell = document.createElement("div");
            oCell.className = "ordersTile";
            oCell.style.float = "left";
            oContainer.appendChild(oCell);
            oCellObj = document.createElement("input");
            if (e.menge) {
                oCellObj.value = e.menge;
                oCellObj.onchange = function(){onChangeExistPos(e.geraetID);};
            } else {
                oCellObj.value = 0;
                oCellObj.onchange = function(){onChangeNewPos(e.geraetID);};
            }
            oCellObj.id = "posTileCount_" + e.geraetID;
            oCell.appendChild(oCellObj);
            oCellObj = document.createElement("h3");
            oCellObj.innerHTML = e.geraetName + " (" + e.hersteller + ")";
            oCellObj.style.marginBottom = "8px";
            oCell.appendChild(oCellObj);
            oCellObj = document.createElement("p");
            oCellObj.style.marginTop = "0px";
            oCellObj.innerHTML = e.nettoEK + " € (netto)";
            oCell.appendChild(oCellObj);
            oInnerContainer = document.createElement("div");
            oInnerContainer.style.width = "100%";
            oCell.appendChild(oInnerContainer);
            e.properties.forEach(pe => {
                oCellObj = document.createElement("h4");
                oCellObj.innerHTML = pe.eigenschaft;
                oCellObj.style.marginBottom = "0px";
                oInnerContainer.appendChild(oCellObj);
                oInnerUl = document.createElement("ul");
                // oInnerUl.style.textAlign = "left";
                oInnerUl.style.display = "left";
                oInnerContainer.appendChild(oInnerUl);
                oCellObj = document.createElement("li");
                oCellObj.style.textAlign = "left";
                oCellObj.innerHTML = pe.wert;
                oInnerUl.appendChild(oCellObj);
            });
            oCellObj = document.createElement("br");
            oCell.appendChild(oCellObj);
        }
    });
}

function onClickBack () {
}

function onClickNext () {
}

function onRemoveExistPosition (dID) {
}

function onRemoveNewPosition (dID) {
}

function onClickAbort () {
}

function onClickSave () {
    let orderID = window.diehEditCurrOrder[0].bestellungID,
        wVar = window.diehOrderChangesCache,
        data,
        path = "/posten",
        oPosCount;

    if (wVar) {
        wVar.forEach(e => {
            oPosCount = document.getElementById("posTileCount_" + e.dID);
            data = {
                geraetID: e.dID, 
                bestellungID: orderID,
                menge: parseInt(oPosCount.value)
            };
            postRequest(data, path).then( function(output){
                if (output.status >= 300) {
                    alert(output.message);
                } else {
                    refreshOrder(2);
                }
            });
        });
        wVar = [];
    }
}

function onChangeExistPos (dID) {
    cachePosChange(dID);
}

function onChangeNewPos (dID) {
    cachePosChange(dID);
}

function cachePosChange (dID) {
    let wVar;

    if (!window.diehOrderChangesCache) {
        window.diehOrderChangesCache = [];
    }
    wVar = window.diehOrderChangesCache;
    if (!wVar.find(e => e.dID === dID)) {
        wVar.push({
            dID: dID,
        });
    }
}

function refreshOrder (oStatus) {
    const   queryString = window.location.search,
            urlParams   = new URLSearchParams(queryString),
            orderID     = urlParams.get('id');
    let path = "/order/" + orderID,
        data;

    data = {
        status: oStatus
    }
    updateRequest(data, path).then( function(output){
        if (output.status >= 300) {
            alert(output.message);
        } else {
            getActualOrder();
        }
    });
}

function openOrderOverview () {
    let orderID = window.diehEditCurrOrder[0].bestellungID,
        wVar = window.diehOrderChangesCache,
        data,
        path = "/posten",
        oPosCount;

    if (wVar) {
        wVar.forEach(e => {
            oPosCount = document.getElementById("posTileCount_" + e.dID);
            data = {
                geraetID: e.dID, 
                bestellungID: orderID,
                menge: parseInt(oPosCount.value)
            };
            postRequest(data, path).then( function(output){
                if (output.status >= 300) {
                    alert(output.message);
                } else {
                    refreshOrder(0);
                    document.getElementById("orderOverviewAccept").showModal();
                }
            });
        });
        wVar = [];
    } else {
        document.getElementById("orderOverviewAccept").showModal();
    }
}

function closeOrderOverview () {
    document.getElementById("orderOverviewAccept").close();
}