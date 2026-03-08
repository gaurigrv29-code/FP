window.onload = function () {

    // Platform usage numbers
    var instagram = 12;
    var youtube = 15;
    var whatsapp = 8;

    // Distraction data
    var distracted = 20;
    var notDistracted = 5;

    // CGPA vs Social Media Usage
    var cgpa = ["6", "7", "8", "9"];
    var social = [2, 3, 4, 5];

    // Call chart function
    createCharts(
        instagram,
        youtube,
        whatsapp,
        distracted,
        notDistracted,
        cgpa,
        social
    );

};