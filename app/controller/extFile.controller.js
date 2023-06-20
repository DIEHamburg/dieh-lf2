fetch("./page/head.html")
    .then(response => {
        return response.text()
    })
    .then(data => {
        document.querySelector("head").innerHTML = data;
    });

fetch("./page/header.html")
    .then(response => {
        return response.text()
    })
    .then(data => {
        document.querySelector("header").innerHTML = data;
    });

fetch("./page/footer.html")
    .then(response => {
        return response.text()
    })
    .then(data => {
        document.querySelector("footer").innerHTML = data;
    });

function insertPageInBox (boxId) {
    let pageName = boxId.split('-')[0];

    switch (pageName) {
        case 'testBox':
            fetch("./page/testBox.html")
                    .then(response => {
                        return response.text()
                    })
                    .then(data => {
                        document.getElementById(boxId).innerHTML = data;
                    });
            break;
    }
}