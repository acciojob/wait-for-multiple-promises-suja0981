//your JS code here. If required.
const output = document.getElementById("output");

function createPromise() {
    return new Promise(function (resolve) {

        // Random time between 1 and 3 seconds
        const delay = Math.floor(Math.random() * 3) + 1;

        setTimeout(function () {
            resolve(delay);
        }, delay * 1000);

    });
}

const promise1 = createPromise();
const promise2 = createPromise();
const promise3 = createPromise();

const startTime = Date.now();

Promise.all([promise1, promise2, promise3])
    .then(function (results) {

        const totalTime = (Date.now() - startTime) / 1000;

        // Remove Loading...
        output.innerHTML = "";

        // Promise 1
        const row1 = document.createElement("tr");
        row1.innerHTML = `
            <td>Promise 1</td>
            <td>${results[0].toFixed(3)}</td>
        `;
        output.appendChild(row1);

        // Promise 2
        const row2 = document.createElement("tr");
        row2.innerHTML = `
            <td>Promise 2</td>
            <td>${results[1].toFixed(3)}</td>
        `;
        output.appendChild(row2);

        // Promise 3
        const row3 = document.createElement("tr");
        row3.innerHTML = `
            <td>Promise 3</td>
            <td>${results[2].toFixed(3)}</td>
        `;
        output.appendChild(row3);

        // Total
        const totalRow = document.createElement("tr");
        totalRow.innerHTML = `
            <td><strong>Total</strong></td>
            <td>${totalTime.toFixed(3)}</td>
        `;
        output.appendChild(totalRow);
    });