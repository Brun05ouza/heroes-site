
      (function () {
        // Mobile menu
        var btn = document.getElementById('menuBtn');
        var menu = document.getElementById('menu');
        btn.addEventListener('click', function () {
          var open = menu.classList.toggle('open');
          btn.setAttribute('aria-expanded', open ? 'true' : 'false');
          btn.textContent = open ? '✕' : '☰';
          btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
        });
        menu.addEventListener('click', function (e) {
          if (e.target.tagName === 'A') {
            menu.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
            btn.textContent = '☰';
            btn.setAttribute('aria-label', 'Abrir menu');
          }
        });

        document.addEventListener('keydown', function(e) { if(e.key === 'Escape' && menu.classList.contains('open')) { btn.click(); btn.focus(); } });

        // Steppers
        document.querySelectorAll('.stepper button').forEach(function (b) {
          b.addEventListener('click', function () {
            var input = document.getElementById(b.getAttribute('data-target'));
            var step = parseInt(b.getAttribute('data-step'), 10);
            var val = (parseInt(input.value, 10) || 0) + step;
            var min = parseInt(input.min, 10), max = parseInt(input.max, 10);
            input.value = Math.max(min, Math.min(max, val));
          });
        });

        // Default date = today
        var dateInput = document.getElementById('f-date');
        var today = new Date();
        var iso = today.getFullYear() + '-' + String(today.getMonth() + 1).padStart(2, '0') + '-' + String(today.getDate()).padStart(2, '0');
        dateInput.min = iso;
        dateInput.value = iso;

        // Booking -> WhatsApp
        document.getElementById('bookForm').addEventListener('submit', function (e) {
          e.preventDefault();
          var name = document.getElementById('f-name').value.trim();
          var dateVal = dateInput.value;
          var time = document.getElementById('f-time').value;
          var adults = document.getElementById('f-adults').value;
          var kids = document.getElementById('f-kids').value;
          var occasion = document.getElementById('f-occasion').value;

          var dateTxt = '';
          if (dateVal) {
            var parts = dateVal.split('-');
            var d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
            dateTxt = d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit', year: 'numeric' });
          }

          var lines = ['Oi! Quero fazer uma reserva no Heróis QG Teresópolis.'];
          if (name) lines.push('Nome: ' + name);
          if (dateTxt) lines.push('Dia: ' + dateTxt);
          lines.push('Horário de chegada: ' + time);
          lines.push('Adultos: ' + adults);
          lines.push('Crianças: ' + kids);
          if (occasion) lines.push('Comemoração: ' + occasion);

          var url = 'https://wa.me/5521967230846?text=' + encodeURIComponent(lines.join('\n'));
          window.open(url, '_blank', 'noopener');
        });

      })();
    