_onInit();

function _onInit () {
    
}

function onPressLogin () {
    let username        = document.getElementById("username").value,
        password        = document.getElementById("password").value,
        path            = "/login";
        data            = {
            username, password
        };

    postRequest(data, path).then( function(output){
        if (output.status >= 300) {
            console.log(output.message);
            alert(output.message);
        } else {
            let expireDate = new Date();

            expireDate.setDate(expireDate.getDate() + 7);
            console.log(output.message);
            document.cookie = "token=" + output.token + "; expires=" + expireDate;
            
            onDialogClose('logRegDialog');
            alert(output.message);
        }
    });
}

function removePageInBox () {
    document.getElementById("login-home").innerHTML = "";
    insertPageInBox('register-home');
}