function createCharts(i, y, w, yes, no, cgpa, social) {

    // Most Used Platform Chart
    new Chart(document.getElementById("platformChart"), {
        type: "pie",
        data: {
            labels: ["Instagram", "YouTube", "WhatsApp"],
            datasets: [{
                label: "Platform Usage",
                data: [i, y, w],
                backgroundColor: [
                    "#ff6384",
                    "#36a2eb",
                    "#ffce56"
                ]
            }]
        }
    });


    // CGPA vs Social Media Usage Chart
    new Chart(document.getElementById("cgpaChart"), {
        type: "bar",
        data: {
            labels: cgpa,
            datasets: [{
                label: "Social Media Hours",
                data: social,
                backgroundColor: "#4bc0c0"
            }]
        },
        options: {
            scales: {
                y: {
                    beginAtZero: true
                }
            }
        }
    });


    // Distraction Chart
    new Chart(document.getElementById("distractionChart"), {
        type: "pie",
        data: {
            labels: ["Distracted", "Not Distracted"],
            datasets: [{
                label: "Distraction Level",
                data: [yes, no],
                backgroundColor: [
                    "#ff9f40",
                    "#9966ff"
                ]
            }]
        }
    });


}