(function() {
    const canvas = document.getElementById('canvas');
    const ctx = canvas.getContext('2d');
    
    let circles = [];
    let selectedCircle = null;
    let isDragging = false;
    let dragOffsetX = 0;
    let dragOffsetY = 0;

    // Redraw the entire canvas
    const draw = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        circles.forEach((circle) => {
            ctx.beginPath();
            ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
            
            if (circle === selectedCircle) {
                // Style for Selected Circle (Red indicating selection)
                ctx.fillStyle = "#ff0054"; 
                ctx.strokeStyle = "#ffffff";
                ctx.lineWidth = 4;
                // Glow effect for selected item
                ctx.shadowBlur = 20;
                ctx.shadowColor = "#ff0054";
            } else {
                // Style for Default Circle (Blue/Purple)
                ctx.fillStyle = "#3a0ca3"; 
                ctx.strokeStyle = "#4cc9f0";
                ctx.lineWidth = 2;
                ctx.shadowBlur = 0;
            }

            ctx.fill();
            ctx.stroke();
            ctx.shadowBlur = 0; // Reset shadow for next items
        });
    };

    //Add or Select Circle
    canvas.addEventListener('mousedown', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Hit detection for selecting existing circles
        let found = false;
        for (let i = circles.length - 1; i >= 0; i--) {
            const c = circles[i];
            const dist = Math.hypot(mouseX - c.x, mouseY - c.y);
            
            if (dist < c.radius) {
                selectedCircle = c;
                isDragging = true;
                dragOffsetX = mouseX - c.x;
                dragOffsetY = mouseY - c.y;
                found = true;
                break;
            }
        }

        //create a new blue circle
        if (!found) {
            circles.push({
                x: mouseX,
                y: mouseY,
                radius: 20
            });
            selectedCircle = null;
        }

        draw();
    });

    //Move selected circle
    canvas.addEventListener('mousemove', (e) => {
        if (isDragging && selectedCircle) {
            const rect = canvas.getBoundingClientRect();
            selectedCircle.x = (e.clientX - rect.left) - dragOffsetX;
            selectedCircle.y = (e.clientY - rect.top) - dragOffsetY;
            draw();
        }
    });

    //Release drag
    canvas.addEventListener('mouseup', () => {
        isDragging = false;
    });

    //Resize selected circle
    canvas.addEventListener('wheel', (e) => {
        if (selectedCircle) {
            e.preventDefault(); 
            
            const step = 5;
            if (e.deltaY < 0) {
                // Scroll Up: Increase radius
                selectedCircle.radius += step;
            } else {
                // Scroll Down: Decrease radius (Min 5px)
                selectedCircle.radius = Math.max(5, selectedCircle.radius - step);
            }
            draw();
        }
    }, { passive: false });

    //Delete selected circle
    window.addEventListener('keydown', (e) => {
        if (e.key === "Delete" && selectedCircle) {
            circles = circles.filter(c => c !== selectedCircle);
            selectedCircle = null;
            draw();
        }
    });

    //setup
    draw();
})();