
_onInit();

function _onInit () {
}
function openCreateCatDialog() {
    document.getElementById('createCatDialog').showModal();
}
function openCreateDevDialog() {
    document.getElementById('createDevDialog').showModal();
}
function onCreateCatDialogClose() {
    onDialogClose('createCatDialog');
}
function onCreateDevDialogClose() {
    onDialogClose('createDevDialog');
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
        }
    });
}