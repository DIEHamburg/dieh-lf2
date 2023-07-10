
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
            const   queryString = window.location.search,
                    urlParams   = new URLSearchParams(queryString),
                    orderID     = urlParams.get('id');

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
    })
}

function _initOverviewSidebar () {
    let oData           = window.diehEditCurrOrder[0],
        oOverview        = document.getElementById("orderOverview"),
        lastCategory    = 0,
        dObj;

    oOverview.innerHTML = "";
    oData.geraete.forEach(de => {
        if (de.selected){
            if (de.kategorieID !== lastCategory) {
                dObj                = document.createElement("h4");
                dObj.innerHTML      = de.kategorieName;
                dObj.style.clear    = "both";
                oOverview.appendChild(dObj);
                lastCategory        = de.kategorieID;
            }
            dObj = document.createElement("p");
            dObj.innerHTML = de.menge;
            dObj.id = "positionCount_exist_" + de.geraetID;
            dObj.style.float = "left";
            oOverview.appendChild(dObj);
            dObj = document.createElement("p");
            dObj.innerHTML = "x&nbsp" + de.geraetName;
            dObj.id = "positionName_exist_" + de.geraetID;
            dObj.style.float = "left";
            oOverview.appendChild(dObj);
            dObj = document.createElement("i");
            dObj.style.display = "block"
            dObj.style.marginBlockStart = "1em"
            dObj.style.marginLeft = "1em"
            dObj.style.marginBlockEnd = "1em"
            dObj.onclick = function(){onRemoveExistPosition(de.geraetID)}
            dObj.className = "fa-solid fa-xmark";
            dObj.style.float = "right";
            oOverview.appendChild(dObj);
            dObj = document.createElement("p");
            dObj.innerHTML = "€";
            dObj.style.float = "right";
            oOverview.appendChild(dObj);
            dObj = document.createElement("p");
            dObj.innerHTML = de.nettoVK;
            dObj.id = "positionPrice_exist_" + de.geraetID;
            dObj.style.float = "right";
            oOverview.appendChild(dObj);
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
}

function onChangeExistPos (dID) {
}

function onChangeNewPos (dID) {
}