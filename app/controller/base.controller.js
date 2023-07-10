async function postRequest(data, path){
    let url     = 'http://localhost:433/api' + path,
        cookieArr = document.cookie.split("; "),
        token;

        cookieArr.forEach(e => {
            if (e.startsWith("token=")) {
                token = e.slice(6)
            }
        });
        token   = "token " + token;
    let options = {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "authorization": token
            },
            body: JSON.stringify(data),
        };
    let response = await fetch(url, options),
        output   = await response.json();

    output.status = response.status;
    return output;
}

async function updateRequest(data, path){
    let url     = 'http://localhost:433/api' + path,
        cookieArr = document.cookie.split("; "),
        token;

        cookieArr.forEach(e => {
            if (e.startsWith("token=")) {
                token = e.slice(6)
            }
        });
        token   = "token " + token;
    let options = {
            method: 'PUT',
            headers: { 
                "Content-Type": "application/json",
                "authorization": token
            },
            body: JSON.stringify(data),
        };
    let response = await fetch(url, options),
        output   = await response.json();

    output.status = response.status;
    return output;
}

async function getRequest(path, filter){
    let url     = 'http://localhost:433/api' + path,
        cookieArr = document.cookie.split("; "),
        token;

        cookieArr.forEach(e => {
            if (e.startsWith("token=")) {
                token = e.slice(6)
            }
        });

    token   = "token " + token;
    if (filter.length <= 0) {
    } else {
        url = url + "/" + filter;
    }

    let options = {
            method: 'GET',
            headers: {
                "Content-Type": "application/json",
                "authorization": token
            },
        },
        response = await fetch(url, options),
        output   = await response.json();

    output.status = response.status;
    return output;
}

async function deleteRequest(path) {
    let url     = 'http://localhost:433/api' + path,
        cookieArr = document.cookie.split("; "),
        token;

        cookieArr.forEach(e => {
            if (e.startsWith("token=")) {
                token = e.slice(6)
            }
        });
        token   = "token " + token;

    let options = {
            method: 'DELETE',
            headers: {
                "Content-Type": "application/json",
                "authorization": token
            }
        };
    let response = await fetch(url, options),
        output   = await response.json();

    output.status = response.status;
    return output;
}

function onDialogClose(id) {
    document.getElementById(id).close();
}

function convertOrderStatusToText(status) {
    switch (status) {
        case 0:
            return "Entwurf ";
            break;
        case 1:
            return "Gelöscht ";
            break;
        case 2:
            return "Bestellt ";
            break;
        case 3:
            return "In Bearbeitung ";
            break;
        case 4:
            return "Versand ";
            break;
        case 5:
            return "Geliefert ";
            break;
        case 6:
            return "Retoure ";
            break;
        case 7:
            return "Storniert ";
            break;
        default:
            return "Unbekannt ";
            break;
    }
}

function convertOrderStatusToIcon(status) {
    switch (status) {
        case 0:
            return "fa-solid fa-file-lines";
            break;
        case 1:
            return "fa-regular fa-trash-can";
            break;
        case 2:
            return "fa-solid fa-file-circle-check";
            break;
        case 3:
            return "fa-solid fa-box-open";
            break;
        case 4:
            return "fa-solid fa-truck";
            break;
        case 5:
            return "fa-solid fa-house-circle-check";
            break;
        case 6:
            return "fa-solid fa-truck fa-flip-horizontal";
            break;
        case 7:
            return "fa-solid fa-ban";
            break;
        default:
            return "fa-solid fa-question";
            break;
    }
}
function convertCategoryToIcon(name) {
    switch (name) {
        case "Monitor":
            return "fa-solid fa-desktop buttonMain shadowLow";
            break;
        case "Laptop":
            return "fa-solid fa-laptop buttonMain shadowLow";
            break;
        case "Maus":
            return "fa-solid fa-computer-mouse buttonMain shadowLow";
            break;
        case "Tastatur":
            return "fa-regular fa-keyboard buttonMain shadowLow";
            break;
        case "Webcam":
            return "fa-solid fa-camera buttonMain shadowLow";
            break;
        case "Headset":
            return "fa-solid fa-headset buttonMain shadowLow";
            break;
        case "Dockingstation":
            return "fa-solid fa-plug buttonMain shadowLow";
            break;
        case "PC":
            return "fa-solid fa-computer buttonMain shadowLow";
            break;
        default:
            return "fa-solid fa-circle-question buttonMain shadowLow";
            break;
    }
}