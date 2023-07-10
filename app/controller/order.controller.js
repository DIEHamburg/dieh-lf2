
_onInit();

function _onInit () {
    initOrderPage();
}

function initOrderPage () {
    getRequest("/categories", "personal").then( function(output){
        let oContainer  = document.getElementById("orderCategorySidebar"),
            oSidebar    = document.getElementById("orderCategorySidebar"),
            oTitle      = document.getElementById("orderCategoryTitle"),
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
            oTitle.innerHTML = window.diehAllCategories[0].kategorieName;
            window.diehAllCategories.forEach(e => {
                oObject = document.createElement("button");
                oObject.innerHTML = e.kategorieName;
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
                    onSelectCategory(window.diehAllCategories[0].kategorieID);
                }
            });
        }
    })
}

function onSelectCategory (catID) {
    let oContainer  = document.getElementById("orderCategoryMain"),
        oData       = window.diehEditCurrOrder,
        oCell,
        oInnerContainer,
        oInnerUl,
        oCellObj;

    oContainer.innerHTML = "";
    oData[0].geraete.forEach(e => {
        if (e.kategorieID === catID) {
            oCell = document.createElement("div");
            oCell.className = "ordersTile";
            oContainer.appendChild(oCell);
            oCellObj = document.createElement("input");
            if (e.menge) {
                oCellObj.value = e.menge;
            } else {
                oCellObj.value = 0;
            }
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