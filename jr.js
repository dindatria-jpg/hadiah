 const birthday = new Date("2026-05-17T00:00:00").getTime();
        
        const screen1 = document.getElementById('screen1');
        const screen2 = document.getElementById('screen2');
        const screen3 = document.getElementById('screen3');
        const screen4 = document.getElementById('screen4');
        const screen5 = document.getElementById('screen5');
        const music = document.getElementById('music');
        const countdownEl = document.getElementById('countdown');
        const typingText = document.getElementById('typingText');

        function start() {
            screen1.classList.add('hidden-screen');
            screen2.classList.remove('hidden-screen');
            music.play().catch(e => console.log("Audio play diizinkan setelah interaksi pengguna"));
        }
        function next() {
            screen2.classList.add('hidden-screen');
            screen3.classList.remove('hidden-screen');
            setTimeout(typeText, 600);
        }
        function showGallery() {
            screen3.classList.add('hidden-screen');
            screen4.classList.remove('hidden-screen');
        }
        function showFinal() {
            screen4.classList.add('hidden-screen');
            screen5.classList.remove('hidden-screen');
        }

        setInterval(() => {
            let now = new Date().getTime();
            let d = birthday - now;
            
            if (d < 0) {
                countdownEl.innerHTML = "🎉 Hari ini ulang tahunnya! 🎉";
                return;
            }
            
            let days = Math.floor(d / (1000 * 60 * 60 * 24));
            let h = Math.floor((d % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            let m = Math.floor((d % (1000 * 60 * 60)) / (1000 * 60));
            let s = Math.floor((d % (1000 * 60)) / 1000);
            
            let timeString = "";
            if(days > 0) timeString += days + " hari ";
            timeString += h + " jam " + m + " mnt " + s + " dtk"; 
            
            countdownEl.innerHTML = timeString + " lagi 💖";
        }, 1000);

        // EFEK MENGETIK
        const text = "Aku ga tau harus mulai dari mana... tapi sejak kamu ada, semuanya terasa beda. Kota ini tak sama tanpa mu. 💖";
        let i = 0;
        function typeText() {
            if (i < text.length) {
                typingText.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeText, 50); 
            }
        }

        let index = 0;
        setInterval(() => {
            let imgs = document.querySelectorAll('.gallery img');
            if(imgs.length === 0) return;
            
            imgs.forEach(img => img.classList.remove('active'));
            index = (index + 1) % imgs.length;
            imgs[index].classList.add('active');
        }, 3000);

        setInterval(() => {
            let h = document.createElement('div');
            h.className = 'heart';
            h.innerHTML = '❤';
            h.style.left = Math.random() * 100 + 'vw';
            
            let size = Math.random() * 15 + 10; 
            h.style.fontSize = size + 'px';
            
            document.body.appendChild(h);
            setTimeout(() => h.remove(), 6000);
        }, 400);
