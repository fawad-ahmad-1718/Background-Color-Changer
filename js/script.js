const moodChanger = (function () {

    let index = 0;

    const colors = ["lightblue", "lightgreen", "lightcoral", "lightpink", "lightyellow"];

    return function () {

        document.body.style.backgroundColor = colors[index];

        index++;

        if (index >= colors.length) {
            index = 0;
        }

    };

})();

document.getElementById("colorBtn").addEventListener("click", moodChanger);