document.addEventListener("DOMContentLoaded", function() {
    
    const sound = document.getElementById("sound");
    const toggleButton = document.getElementById("toggleButton");
    toggleButton.addEventListener("click", function() {
        if (sound.paused) {
            sound.play().catch(function(error) {
                console.error("שגיאה בהפעלה:", error);
            });
        } else {
            sound.pause();
        }
    });
});