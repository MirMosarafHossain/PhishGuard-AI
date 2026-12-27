let currentUILang = 'en';

    const I18N = {
      en: {
        heroTitle: 'Smart <span class="text-[#0284C7]">Phishing</span> &amp; Scam Detector',
        heroSub: 'Analyze suspicious Emails, SMS, WhatsApp messages, URLs, and QR codes instantly with Explainable AI.',
        modeText: 'Message / Email',
        modeQR: 'QR Code (Quishing)',
        testSms: 'Test SMS Scam',
        testWa: 'Test WhatsApp Scam',
        testEmail: 'Test Email Scam',
        placeholder: 'Paste suspicious Email, SMS, or WhatsApp message here...',
        scanBtn: 'Analyze Message →',
        qrTitle: 'Upload a QR Code Image',
        qrSub: 'Decoded locally in your browser (no server upload)',
        resHeading: 'Analysis Result',
        riskLabel: 'Risk Score',
        highlightLabel: 'Explainable AI Highlights',
        reasonsLabel: 'Detection Reasons',
        historyTitle: 'Recent Analysis History',
        waiting: 'WAITING',
        safe: 'SAFE',
        suspicious: 'SUSPICIOUS',
        phishing: 'PHISHING DETECTED'
      },
      bn: {
        heroTitle: 'স্মার্ট <span class="text-[#0284C7]">ফিশিং</span> ও স্ক্যাম ডিটেক্টর',
        heroSub: 'সন্দেহজনক Email, SMS, WhatsApp মেসেজ, লিংক ও QR কোড মুহূর্তেই যাচাই করুন Explainable AI দিয়ে।',
        modeText: 'মেসেজ / ইমেইল',
        modeQR: 'QR কোড (Quishing)',
        testSms: 'টেস্ট SMS স্ক্যাম',
        testWa: 'টেস্ট WhatsApp স্ক্যাম',
        testEmail: 'টেস্ট Email স্ক্যাম',
        placeholder: 'সন্দেহজনক Email, SMS বা WhatsApp মেসেজ এখানে পেস্ট করুন...',
        scanBtn: 'মেসেজ বিশ্লেষণ করুন →',
        qrTitle: 'একটি QR কোড ছবি আপলোড করুন',
        qrSub: 'সম্পূর্ণ আপনার ব্রাউজারেই স্ক্যান হবে (সার্ভারে আপলোড হয় না)',
        resHeading: 'বিশ্লেষণের ফলাফল',
        riskLabel: 'ঝুঁকির মাত্রা (Risk Score)',
        highlightLabel: 'হাইলাইট করা ঝুঁকিপূর্ণ অংশ',
        reasonsLabel: 'শনাক্তের কারণসমূহ',
        historyTitle: 'সাম্প্রতিক স্ক্যান হিস্ট্রি',
        waiting: 'অপেক্ষমান',
        safe: 'নিরাপদ (SAFE)',
        suspicious: 'সন্দেহজনক',
        phishing: 'ফিশিং শনাক্ত হয়েছে'
      },
      hi: {
        heroTitle: 'स्मार्ट <span class="text-[#0284C7]">फ़िशिंग</span> और स्कैम डिटेक्टर',
        heroSub: 'Explainable AI से संदिग्ध Email, SMS, WhatsApp मैसेज, लिंक और QR कोड तुरंत जांचें।',
        modeText: 'मैसेज / ईमेल',
        modeQR: 'QR कोड (Quishing)',
        testSms: 'टेस्ट SMS स्कैम',
        testWa: 'टेस्ट WhatsApp स्कैम',
        testEmail: 'टेस्ट Email स्कैम',
        placeholder: 'संदिग्ध Email, SMS या WhatsApp मैसेज यहाँ पेस्ट करें...',
        scanBtn: 'मैसेज स्कैन करें →',
        qrTitle: 'QR कोड इमेज अपलोड करें',
        qrSub: 'आपके ब्राउज़र में ही सुरक्षित रूप से स्कैन होगा',
        resHeading: 'विश्लेषण परिणाम',
        riskLabel: 'रिस्क स्कोर',
        highlightLabel: 'Explainable AI हाइलाइट्स',
        reasonsLabel: 'खतरे के कारण',
        historyTitle: 'हालिया स्कैन इतिहास',
        waiting: 'प्रतीक्षारत',
        safe: 'सुरक्षित (SAFE)',
        suspicious: 'संदिग्ध',
        phishing: 'फ़िशिंग डिटेक्ट हुआ'
      }
    };

    const SAMPLES = {
      sms: 'URGENT: Your SBI bank account is suspended! Update KYC immediately and share OTP at http://sbi-verify-kyc.xyz/login or your account will be blocked.',
      wa: 'Apnar bank account bondho hoye jabe! Ekhoni apnar KYC update korun ebong OTP din: http://bit.ly/3xFakeKyc',
      email: 'Dear Customer, Congratulations! You won a lottery prize of Rs 50,000. Click http://claim-bonus.top/@secure to verify password and claim now.'
    };

    const SCAM_KEYWORDS = [
      'urgent', 'suspended', 'blocked', 'verify', 'kyc', 'otp', 'password', 'lottery',
      'winner', 'prize', 'click here', 'immediately', 'account', 'bank', 'claim',
      'bondho', 'ekhoni', 'apnar', 'korun', 'din', 'band', 'jayega', 'jeet', 'karein', 'aapka'
    ];

    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-text').textContent = msg;
      t.classList.remove('hidden');
      setTimeout(() => t.classList.add('hidden'), 2200);
    }

    function setUILang(lang) {
      currentUILang = lang;
      const d = I18N[lang];
      ['en', 'bn', 'hi'].forEach(l => {
        const btn = document.getElementById('lang-' + l);
        btn.className = l === lang
          ? 'px-3 py-1 rounded-full text-xs font-bold transition-all bg-[#0284C7] text-white shadow-sm cursor-pointer'
          : 'px-3 py-1 rounded-full text-xs font-bold transition-all text-sky-800 hover:bg-white/70 cursor-pointer';
      });
      document.getElementById('ui-hero-title').innerHTML = d.heroTitle;
      document.getElementById('ui-hero-sub').textContent = d.heroSub;
      document.getElementById('mode-text').textContent = d.modeText;
      document.getElementById('mode-qr').textContent = d.modeQR;
      document.getElementById('btn-test-sms').textContent = d.testSms;
      document.getElementById('btn-test-wa').textContent = d.testWa;
      document.getElementById('btn-test-email').textContent = d.testEmail;
      document.getElementById('msg-input').placeholder = d.placeholder;
      document.getElementById('btn-scan').textContent = d.scanBtn;
      document.getElementById('ui-qr-title').textContent = d.qrTitle;
      document.getElementById('ui-qr-sub').textContent = d.qrSub;
      document.getElementById('ui-res-heading').textContent = d.resHeading;
      document.getElementById('ui-risk-label').textContent = d.riskLabel;
      document.getElementById('ui-highlight-label').textContent = d.highlightLabel;
      document.getElementById('ui-reasons-label').textContent = d.reasonsLabel;
      document.getElementById('ui-history-title').textContent = d.historyTitle;
    }

    function switchMode(mode) {
      const isText = mode === 'text';
      document.getElementById('panel-text').classList.toggle('hidden', !isText);
      document.getElementById('panel-qr').classList.toggle('hidden', isText);
      document.getElementById('mode-text').className = isText
        ? 'flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all bg-[#0284C7] text-white shadow-sm cursor-pointer'
        : 'flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all text-sky-800 hover:bg-white cursor-pointer';
      document.getElementById('mode-qr').className = !isText
        ? 'flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all bg-[#0284C7] text-white shadow-sm cursor-pointer'
        : 'flex-1 py-2 px-3 rounded-lg text-xs font-bold transition-all text-sky-800 hover:bg-white cursor-pointer';
    }

    function loadSample(type) {
      document.getElementById('msg-input').value = SAMPLES[type];
      analyzeMessage();
    }

    function escapeHtml(str) {
      return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
    }

    function analyzeMessage(overrideText = null) {
      const text = (overrideText !== null ? overrideText : document.getElementById('msg-input').value).trim();
      if (!text) {
        showToast('Please enter a message or URL first.');
        return;
      }
      const lower = text.toLowerCase();
      let score = 0;
      const reasons = [];

      // Keyword detection
      const foundKeywords = SCAM_KEYWORDS.filter(k => lower.includes(k));
      if (foundKeywords.length > 0) {
        score += Math.min(55, foundKeywords.length * 14);
        reasons.push(`Suspicious keywords detected: ${foundKeywords.slice(0, 6).join(', ')}`);
      }

      // URL Deep Inspection
      const urlRegex = /(https?:\/\/[^\s]+|www\.[^\s]+)/gi;
      const urls = text.match(urlRegex) || [];
      urls.forEach(u => {
        if (u.startsWith('http://')) {
          score += 18;
          reasons.push(`Insecure HTTP link found: ${u}`);
        }
        if (u.includes('@')) {
          score += 22;
          reasons.push(`Deceptive '@' URL redirect trick detected.`);
        }
        if (/(bit\.ly|tinyurl\.com|rb\.gy|t\.co)/i.test(u)) {
          score += 20;
          reasons.push(`Shortened URL hides true destination: ${u}`);
        }
        if (/\.(xyz|top|click|ru|zip|tk)\b/i.test(u)) {
          score += 25;
          reasons.push(`High-risk domain extension in: ${u}`);
        }
      });

      score = Math.min(100, score);
      const d = I18N[currentUILang];
      const badge = document.getElementById('res-badge');
      const bar = document.getElementById('res-bar');

      let verdict = d.safe;
      if (score >= 60) {
        verdict = d.phishing;
        badge.className = 'px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-rose-100 text-rose-700 border border-rose-200';
        bar.className = 'h-full rounded-full bg-rose-500 transition-all duration-500';
      } else if (score >= 30) {
        verdict = d.suspicious;
        badge.className = 'px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-amber-100 text-amber-800 border border-amber-200';
        bar.className = 'h-full rounded-full bg-amber-500 transition-all duration-500';
      } else {
        badge.className = 'px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-emerald-100 text-emerald-700 border border-emerald-200';
        bar.className = 'h-full rounded-full bg-emerald-500 transition-all duration-500';
      }

      badge.textContent = verdict;
      document.getElementById('res-score').textContent = `${score}%`;
      bar.style.width = `${score}%`;

      // Highlighted Message Preview (Explainable AI)
      let highlighted = escapeHtml(text);
      urls.forEach(u => {
        const eu = escapeHtml(u);
        highlighted = highlighted.replaceAll(eu, `<mark class="bg-rose-100 text-rose-800 font-semibold px-1 rounded border border-rose-300">${eu}</mark>`);
      });
      foundKeywords.forEach(k => {
        const reg = new RegExp(`\\b(${k})\\b`, 'gi');
        highlighted = highlighted.replace(reg, `<mark class="bg-amber-100 text-amber-900 font-semibold px-0.5 rounded">$1</mark>`);
      });
      document.getElementById('res-highlight').innerHTML = highlighted;

      // Reasons list
      const rBox = document.getElementById('res-reasons');
      rBox.innerHTML = reasons.length > 0
        ? reasons.map(r => `<li class="p-2 rounded-lg bg-sky-50 border border-sky-200/70">• ${escapeHtml(r)}</li>`).join('')
        : `<li class="p-2 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">• No suspicious keywords or malicious URLs detected.</li>`;

      saveHistory(text, score, verdict);
    }

    function handleQRUpload(e) {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          canvas.width = img.width;
          canvas.height = img.height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0);
          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const box = document.getElementById('qr-decoded-box');
          box.classList.remove('hidden');
          if (typeof jsQR !== 'function') {
            box.textContent = 'QR scanner library could not load. Check your internet connection and refresh.';
            showToast('QR scanner library unavailable.');
            return;
          }
          const code = jsQR(imageData.data, imageData.width, imageData.height);
          if (code && code.data) {
            box.textContent = `Decoded QR Content: ${code.data}`;
            analyzeMessage(code.data);
            showToast('QR Code scanned & analyzed!');
          } else {
            box.textContent = 'No readable QR code found in this image.';
            showToast('Could not detect QR code.');
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    }


    function readHistory() {
      try {
        const parsed = JSON.parse(localStorage.getItem('pg_history') || '[]');
        return Array.isArray(parsed) ? parsed : [];
      } catch (error) {
        console.warn('Saved scan history is unreadable:', error);
        return [];
      }
    }

    function saveHistory(text, score, verdict) {
      const list = readHistory();
      list.unshift({
        snippet: text.slice(0, 70) + (text.length > 70 ? '...' : ''),
        score,
        verdict,
        time: new Date().toLocaleTimeString()
      });
      try { localStorage.setItem('pg_history', JSON.stringify(list.slice(0, 9))); }
      catch (error) { console.warn('Could not save scan history:', error); }
      renderHistory();
    }

    function clearHistory() {
      try { localStorage.removeItem('pg_history'); }
      catch (error) { console.warn('Could not clear scan history:', error); }
      renderHistory();
      showToast('History cleared.');
    }

    function renderHistory() {
      const box = document.getElementById('history-list');
      const list = readHistory();
      if (list.length === 0) {
        box.innerHTML = `<div class="text-sky-700/60 font-mono text-xs col-span-full">No scans saved yet.</div>`;
        return;
      }
      box.innerHTML = list.map(item => `
        <div class="p-3 rounded-xl bg-white/90 border border-sky-200/70 space-y-1.5">
          <div class="flex items-center justify-between text-[10px] font-mono font-bold">
            <span class="${item.score >= 60 ? 'text-rose-600' : item.score >= 30 ? 'text-amber-600' : 'text-emerald-600'}">${item.score}% • ${item.verdict}</span>
            <span class="text-sky-500">${item.time}</span>
          </div>
          <div class="text-sky-950/85 truncate">${escapeHtml(item.snippet)}</div>
        </div>
      `).join('');
    }

    // Live 3D Sky Glass Scam Alert Block Flow (#22) Animation
    function init3DBackground() {
      const canvas = document.getElementById('bg-3d-canvas');
      const ctx = canvas.getContext('2d');
      let w = window.innerWidth, h = window.innerHeight;
      const resize = () => {
        const dpr = window.devicePixelRatio || 1;
        w = window.innerWidth; h = window.innerHeight;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      const threats = Array.from({ length: 14 }, (_, i) => ({
        speed: 0.12 + (i % 4) * 0.035,
        offset: i * 0.13,
        yRatio: (i / 14) * 0.85 + 0.08
      }));

      const draw = (time) => {
        const t = time * 0.001;
        const cx = w / 2;
        ctx.clearRect(0, 0, w, h);

        // Center Firewall Shield Line
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.25)';
        ctx.lineWidth = 2.5;
        ctx.setLineDash([10, 8]);
        ctx.beginPath();
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, h);
        ctx.stroke();
        ctx.setLineDash([]);

        // Floating SCAM -> SAFE Flow Badges
        threats.forEach((th) => {
          const px = ((t * th.speed + th.offset) % 1) * w;
          const py = th.yRatio * h + Math.sin(t * 1.4 + th.offset * 10) * 10;
          const isSafe = px > cx - 10;

          ctx.fillStyle = isSafe ? 'rgba(16, 185, 129, 0.16)' : 'rgba(225, 29, 72, 0.16)';
          ctx.strokeStyle = isSafe ? 'rgba(16, 185, 129, 0.50)' : 'rgba(225, 29, 72, 0.50)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.roundRect(px - 24, py - 11, 48, 22, 6);
          ctx.fill();
          ctx.stroke();

          ctx.font = 'bold 9px "JetBrains Mono", monospace';
          ctx.fillStyle = isSafe ? '#047857' : '#BE123C';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(isSafe ? 'SAFE' : 'SCAM', px, py + 0.5);
        });

        requestAnimationFrame(draw);
      };
      requestAnimationFrame(draw);
    }

    window.onload = () => {
      setUILang(currentUILang);
      renderHistory();
      init3DBackground();
    };
