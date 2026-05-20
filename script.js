// Chatbot functionality
const chat = document.getElementById('chat');
const form = document.getElementById('chat-form');
const input = document.getElementById('user-input');
const themeToggle = document.getElementById('theme-toggle');
const backBtn = document.getElementById('back-btn');

function scrollToBottom() {
    chat.scrollTop = chat.scrollHeight;
}

form.onsubmit = async (e) => {
    e.preventDefault();
    const userMsg = input.value;
    if (!userMsg.trim()) return;
    chat.innerHTML += `<div class="user"><i class="fas fa-user"></i> <b>You:</b> ${userMsg}</div>`;
    input.value = '';
    scrollToBottom();

    chat.innerHTML += `<div class="bot typing"><i class="fas fa-robot"></i> <b>Bot:</b> <span class="typing-dots">Typing...</span></div>`;
    scrollToBottom();

    try {
        const res = await fetch('chat.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: userMsg })
        });

        const data = await res.json();
        chat.querySelector('.typing').remove();
        chat.innerHTML += `<div class="bot"><i class="fas fa-robot"></i> <b>Bot:</b> ${data.response}</div>`;
        scrollToBottom();
    } catch (error) {
        chat.querySelector('.typing').remove();
        chat.innerHTML += `<div class="bot error"><i class="fas fa-exclamation-circle"></i> <b>Bot:</b> Sorry, something went wrong!</div>`;
        scrollToBottom();
    }
};

// Timestamp updater
function updateTimestamp() {
    const now = new Date();
    document.getElementById('current-timestamp').textContent =
        now.toLocaleString(undefined, {
            year: 'numeric', month: 'long', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
}
updateTimestamp();
setInterval(updateTimestamp, 1000);

// Theme toggle
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    document.body.classList.toggle('light-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    themeToggle.innerHTML = `<i class="fas ${isDarkMode ? 'fa-moon' : 'fa-sun'}"></i>`;
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    updateCanvasColors(); // Update canvas colors based on theme
});

// Load saved theme
const savedTheme = localStorage.getItem('theme') || 'dark';
document.body.classList.add(savedTheme + '-mode');
themeToggle.innerHTML = `<i class="fas ${savedTheme === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>`;

// Back button
backBtn.addEventListener('click', () => {
    window.history.back();
});

// Canvas animation
function n(e) {
    this.init(e || {});
}

n.prototype = {
    init: function (e) {
        this.phase = e.phase || 0;
        this.offset = e.offset || 0;
        this.frequency = e.frequency || 0.001;
        this.amplitude = e.amplitude || 1;
    },
    update: function () {
        this.phase += this.frequency;
        e = this.offset + Math.sin(this.phase) * this.amplitude;
        return e;
    },
    value: function () {
        return e;
    },
};

function Node() {
    this.x = 0;
    this.y = 0;
    this.vy = 0;
    this.vx = 0;
}

function Line(e) {
    this.init(e || {});
}

Line.prototype = {
    init: function (e) {
        this.spring = e.spring + 0.1 * Math.random() - 0.02;
        this.friction = E.friction + 0.01 * Math.random() - 0.002;
        this.nodes = [];
        for (var t, n = 0; n < E.size; n++) {
            t = new Node();
            t.x = pos.x;
            t.y = pos.y;
            this.nodes.push(t);
        }
    },
    update: function () {
        var e = this.spring,
            t = this.nodes[0];
        t.vx += (pos.x - t.x) * e;
        t.vy += (pos.y - t.y) * e;
        for (var n, i = 0, a = this.nodes.length; i < a; i++) {
            t = this.nodes[i];
            if (i > 0) {
                n = this.nodes[i - 1];
                t.vx += (n.x - t.x) * e;
                t.vy += (n.y - t.y) * e;
                t.vx += n.vx * E.dampening;
                t.vy += n.vy * E.dampening;
            }
            t.vx *= this.friction;
            t.vy *= this.friction;
            t.x += t.vx;
            t.y += t.vy;
            e *= E.tension;
        }
    },
    draw: function () {
        var e, t,
            n = this.nodes[0].x,
            i = this.nodes[0].y;
        ctx.beginPath();
        ctx.moveTo(n, i);
        for (var a = 1, o = this.nodes.length - 2; a < o; a++) {
            e = this.nodes[a];
            t = this.nodes[a + 1];
            n = 0.5 * (e.x + t.x);
            i = 0.5 * (e.y + t.y);
            ctx.quadraticCurveTo(e.x, e.y, n, i);
        }
        e = this.nodes[a];
        t = this.nodes[a + 1];
        ctx.quadraticCurveTo(e.x, e.y, t.x, t.y);
        ctx.stroke();
        ctx.closePath();
    },
};

function onMousemove(e) {
    function o() {
        lines = [];
        for (var e = 0; e < E.trails; e++)
            lines.push(new Line({ spring: 0.4 + (e / E.trails) * 0.025 }));
    }

    function c(e) {
        if (e.touches) {
            pos.x = e.touches[0].pageX;
            pos.y = e.touches[0].pageY;
        } else {
            pos.x = e.clientX;
            pos.y = e.clientY;
        }
        e.preventDefault();
    }

    function l(e) {
        if (e.touches.length === 1) {
            pos.x = e.touches[0].pageX;
            pos.y = e.touches[0].pageY;
        }
    }

    document.removeEventListener('mousemove', onMousemove);
    document.removeEventListener('touchstart', onMousemove);
    document.addEventListener('mousemove', c);
    document.addEventListener('touchmove', c);
    document.addEventListener('touchstart', l);
    c(e);
    o();
    render();
}

function updateCanvasColors() {
    const isDarkMode = document.body.classList.contains('dark-mode');
    ctx.strokeStyle = isDarkMode
        ? 'hsla(' + Math.round(f.update()) + ',50%,20%,0.8)'
        : 'hsla(' + Math.round(f.update()) + ',50%,50%,0.6)';
}

function render() {
    if (ctx.running) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
        ctx.globalCompositeOperation = 'lighter';
        updateCanvasColors();
        ctx.lineWidth = 3;
        for (var e, t = 0; t < E.trails; t++) {
            e = lines[t];
            e.update();
            e.draw();
        }
        ctx.frame++;
        window.requestAnimationFrame(render);
    }
}

function resizeCanvas() {
    ctx.canvas.width = window.innerWidth;
    ctx.canvas.height = window.innerHeight;
}

var ctx, f, e = 0, pos = {}, lines = [], E = {
    debug: true,
    friction: 0.5,
    trails: 20,
    size: 50,
    dampening: 0.25,
    tension: 0.98,
};

const renderCanvas = function () {
    ctx = document.getElementById('canvas').getContext('2d');
    ctx.running = true;
    ctx.frame = 1;
    f = new n({
        phase: Math.random() * 2 * Math.PI,
        amplitude: 85,
        frequency: 0.0015,
        offset: 285,
    });
    document.addEventListener('mousemove', onMousemove);
    document.addEventListener('touchstart', onMousemove);
    document.body.addEventListener('orientationchange', resizeCanvas);
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('focus', () => {
        if (!ctx.running) {
            ctx.running = true;
            render();
        }
    });
    window.addEventListener('blur', () => {
        ctx.running = false; // Pause animation when window is not focused
    });
    resizeCanvas();
};

window.onload = function () {
    renderCanvas();
};