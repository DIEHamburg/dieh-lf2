_onInit();

function _onInit () {
    initAllOrders();
}

function initAllOrders () {
    getRequest("/orders", "personal").then( function(output){
        let oContainer         = document.getElementById("allOrdersContainer"),
            oTile,
            oObj;

        // oContainer.innerHTML   = "";
        window.diehAllPersonalOrders = [];
        if (output.status >= 300) {
            alert("Error in function 'initAllOrders()'");
        } else {
            let oData = output.data;
            oData.forEach(e => {
                oTile = document.createElement("div");
                oTile.className += "allOrdersBtn shadow"
                oTile.onclick = function(){onSelectOrder(e.bestellungID);}
                oContainer.appendChild(oTile);
                oObj = document.createElement("h3");
                oObj.innerHTML = e.bestellungID;
                oTile.appendChild(oObj);
                oObj = document.createElement("p");
                // oObj.innerHTML = convertOrderStatusToText(e.status);
                oObj.setAttribute("class", convertOrderStatusToIcon(e.status));
                oObj.style.color = "rgba(38, 10, 58, 0.932)";
                oObj.style.fontSize = "1.5rem";
                oTile.appendChild(oObj);
                oObj = document.createElement("p");
                oObj.innerHTML = e.bNettoVK.toFixed(2) + " € (Netto)";
                oTile.appendChild(oObj);
                oObj = document.createElement("p");
                oObj.innerHTML = "+ " + e.bMwstVK.toFixed(2) + " € (Mwst)";
                oTile.appendChild(oObj);
                oObj = document.createElement("p");
                oObj.innerHTML = "= " + e.bBruttoVK.toFixed(2) + " € (Brutto)";
                oTile.appendChild(oObj);
            });
        }
    })
}

function onSelectOrder(orderID) {
    location.href = "order?id=" + orderID;
}

function newOrder() {
    let path            = "/order";
        data            = {
            uuid: 0
        };
        
    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            alert(output.message);
        } else {
            location.href = "order?id=" + output.data[0].bestellungID;
        }
    });
}
