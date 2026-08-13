dragElement(document.getElementById("welcomescreen"));

function dragElement(element){
    var ini_x = 0;
    var ini_y = 0;
    var cur_x = 0;
    var cur_y = 0;

    if (document.getElementById(element.id + "header")){
        document.getElementById(element.id + "header").onmousedown = startDragging;
    } else {
        element.onmousedown = startDragging;
    }
}

function startDragging(e){
    e = e || window.event;
    e.preventDefault();
    ini_x = e.clientX;
    ini_y = e.clientY;
    document.onmouseup = stopDragging;
    document.onmousemove = dragElement;
}

function dragElement(e){
    e = e || window.event;
    e.preventDefault();
    cur_x = ini_x - e.clientX;
    cur_y = ini_y - e.clientY;

    element.style.top = (element.offsetTop - currentY) + "px";
    element.style.left = (element.offsetLeft - currentX) + "px";
}

function stopDragging(){
    document.onmouseup = null;
    document.onmousemove = null;
}