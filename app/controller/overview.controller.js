
_onInit();

function _onInit () {
    addContent();
}

function addContent () {
    let contentDiv = document.getElementById('contentOverview');

    contentDiv.innerHTML = "";

    for(let i = 0; i < 8; i++) {
        let div = document.createElement('div');
        let text = document.createElement('p');

        contentDiv.appendChild(div);

        div.appendChild(text);
    }
}