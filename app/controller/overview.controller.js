
_onInit();

function _onInit () {
    addContentD();
}

function addContentD () {
    let path = "/devices";

    getRequest(path, "0").then( function(output){
        let cDiv = document.getElementById("contentOverviewInner");
        let cRow = document.createElement('div');

        if (output.status >= 300) {
            console.log(output.message);
        } else {
            cDiv.appendChild(cRow);
        }
    });
}