_onInit();

function _onInit () {
    
}
function onlogin () {
    document.getElementById('logRegDialog').showModal();
    insertPageInBox('login-home');
}

function onLogRegDialogClose() {
    onDialogClose('logRegDialog');
}