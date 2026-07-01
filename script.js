const templateString = `<html>
<head>
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8">
	<meta name="viewport" content="width=device-width">
	<meta http-equiv="X-UA-Compatible" content="IE=edge">
	<title></title>
	<style id="font-faces">
		@font-face {
			font-family: "OnSansTextSemibold";
			src: url("https://braze-images.com/appboy/communication/assets/font_assets/files/681559b9f5d38e006579615c/original.woff?1746229689") format("woff");
		}
		@font-face {
			font-family: "OnSansDisplayExtrabold";
			src: url("https://braze-images.com/appboy/communication/assets/font_assets/files/681559b105b54c0064f6baf2/original.woff?1746229681") format("woff");
			font-size: 60px !important;
			letter-spacing: 0.64px !important;
			line-height: 87.5 !important;
		}
		@font-face {
			font-family: "OnSansTextRegular";
			src: url("https://braze-images.com/appboy/communication/assets/font_assets/files/681559b7fbbbc7006402f863/original.woff?1746229687") format("woff");
			font-size: 23px !important;
			letter-spacing: 0.4px !important;
			line-height: 38px !important;
		}
		@font-face {
			font-family: "OnSansTextBold";
			src: url("https://braze-images.com/appboy/communication/assets/font_assets/files/681559b47cdadb0065338ff9/original.woff?1746229684") format("woff");
			font-size: 16px !important
		}
	</style>
	<style type="text/css">
		body {
			font-family: 'OnSansTextRegular', sans-serif;
			margin: 0; padding: 0;
			background-color: rgba(0, 0, 0, 0.5);
			display: flex; justify-content: center; align-items: center;
			height: 100vh;
			-webkit-font-smoothing: antialiased;
			-moz-osx-font-smoothing: grayscale;
		}
		.modal-container {
			position: relative;
			max-width: 400px; width: 95%;
			box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
			z-index: 100;
		}
		.countdown-banner {
			color: {{COUNTDOWN_COLOR}}; text-align: center;
			padding: 10px 0px;
			font-family: 'OnSansDisplayExtrabold', sans-serif;
			font-size: 30px; letter-spacing: 0.6px !important;
			text-transform: uppercase;
			border-top-left-radius: 0px; border-top-right-radius: 0px;
			margin-bottom: 0; width: 100%;
			text-align: center; position: absolute;
			top: 22px; z-index: 101;
		}
		.countdown-banner i { font-size: 12px; font-style: normal !important; }
		.img-container {
			position: relative;
			background-color: {{BG_COLOR}};
			height: 540px; overflow: hidden;
		}
		.img-container img { position: relative; top: -45px; }
		.button-container {
			position: absolute; bottom: 20px; left: 50%;
			transform: translateX(-50%);
			display: flex; justify-content: center; align-items: stretch;
			z-index: 101; width: 100%; gap: 12px;
			padding: 0 16px; box-sizing: border-box;
		}
		button, .button {
			background-color: #ffffff; color: #000000;
			padding: 16px; text-decoration: none;
			font-family: 'OnSansTextRegular', sans-serif;
			font-size: 16px; display: inline-block;
			width: 100%; text-align: center; text-transform: uppercase;
			border: 1px solid #ffffff; line-height: 1.2;
			flex: 1; border-radius: 6px; cursor: pointer;
		}
		.button.primary { background-color: #ffffff; color: #000000; border: 1px solid #ffffff; }
		.button.secondary { background-color: #ffffff; color: #000000; border: 1px solid #FFFFFF; }
		.close-button {
			position: absolute; top: 10px; right: 10px;
			background-color: transparent; border: none; color: #ffffff;
			margin: 0; padding: 10px; width: auto;
			font-size: 20px; cursor: pointer; z-index: 101;
		}
		img {
			width: 100%; display: block;
			border-top-left-radius: 10px; border-top-right-radius: 10px;
		}
	</style>
</head>
<body>
	<div class="modal-container" id="iam">
		{{COUNTDOWN_HTML}}
		<div class="img-container">
			<button class="close-button" onclick="brazeBridge.closeMessage();">✕</button>
			<img src="{{MAIN_IMAGE_URL}}" />
			<div class="button-container">
{{BUTTONS_HTML}}
			</div>
		</div>
	</div>
	<script>
		const cta = document.querySelector("#cta");
		const details = document.querySelector("#details");
		
		let ctaUrl = "{{BTN1_URL}}"; 
		let detailsUrl = "{{BTN2_URL}}";
		if (/android/i.test(navigator.userAgent)) {
			if (ctaUrl) ctaUrl = ctaUrl.includes("?") ? ctaUrl + "&abDeepLink=true&mweb=true" : ctaUrl + "?abDeepLink=true&mweb=true";
			if (detailsUrl) detailsUrl = detailsUrl.includes("?") ? detailsUrl + "&abDeepLink=true&mweb=true" : detailsUrl + "?abDeepLink=true&mweb=true";
		}
		if (cta) {
			cta.addEventListener("click", function (e) {
				e.preventDefault();
				brazeBridge.logClick("0");
				if (ctaUrl) {
					window.location.href = ctaUrl;
				}
				brazeBridge.closeMessage();
			});
		}
		if (details) {
			details.addEventListener("click", function (e) {
				e.preventDefault();
				brazeBridge.logClick("1");
				if (detailsUrl) {
					window.location.href = detailsUrl;
				}
			});
		}
	</script>
	{{COUNTDOWN_SCRIPT}}
</body>
</html>`;

document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const copyBtn = document.getElementById('copy-btn');
    const outputHtml = document.getElementById('output-html');

    function generateHtml() {
        const topImageUrl = document.getElementById('top-image-url').value;
        const mainImageUrl = document.getElementById('main-image-url').value;
        const bgColor = document.getElementById('bg-color').value;
        const countdownColor = document.getElementById('countdown-color').value;
        const enableCountdown = document.getElementById('enable-countdown').checked;
        const countdownDate = document.getElementById('countdown-date').value;
        const btn1Text = document.getElementById('btn1-text').value;
        const btn1Url = document.getElementById('btn1-url').value;
        const btn2Text = document.getElementById('btn2-text').value;
        const btn2Url = document.getElementById('btn2-url').value;

        const countdownHtml = enableCountdown ? `		<div class="countdown-headline">
			<img src="${topImageUrl}" />
		</div>
		<div class="countdown-banner" id="countdown">
			<span id="countdown-timer"></span>
		</div>` : '';

        const countdownScript = enableCountdown ? `	<script>
		var countDownDate = new Date("${countdownDate}").getTime();
		var myfunc = setInterval(function () {
			var now = new Date().getTime();
			var distance = countDownDate - now;
			var days = Math.floor(distance / (1000 * 60 * 60 * 24));
			var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
			var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
			var seconds = Math.floor((distance % (1000 * 60)) / 1000);
			document.getElementById("countdown-timer").innerHTML =
				(days > 0 ? days + " <i>days</i> " : "") +
				('0' + hours).slice(-2) + " <i>hrs</i> " +
				('0' + minutes).slice(-2) + " <i>min</i> " +
				('0' + seconds).slice(-2) + " <i>sec</i> ";
			if (distance < 0) {
				clearInterval(myfunc);
				document.getElementById("countdown-timer").innerHTML = "EXPIRED";
			}
		}, 1000);
	<\/script>` : '';

        const hasSecondaryBtn = btn2Text.trim() !== '' || btn2Url.trim() !== '';
        
        let buttonsHtml = `				<a id="cta" class="button primary">${btn1Text}</a>`;
        if (hasSecondaryBtn) {
            buttonsHtml += `\n				<a id="details" class="button secondary">${btn2Text}</a>`;
        }

        // Perform all replacements
        let result = templateString
            .replace('{{BUTTONS_HTML}}', buttonsHtml)
            .replace('{{COUNTDOWN_HTML}}', countdownHtml)
            .replace('{{COUNTDOWN_SCRIPT}}', countdownScript)
            .replace('{{TOP_IMAGE_URL}}', topImageUrl)
            .replace('{{MAIN_IMAGE_URL}}', mainImageUrl)
            .replace('{{BG_COLOR}}', bgColor)
            .replace('{{COUNTDOWN_COLOR}}', countdownColor)
            .replace('{{COUNTDOWN_DATE}}', countdownDate)
            .replace('{{BTN1_URL}}', btn1Url)
            .replace('{{BTN2_URL}}', btn2Url);

        outputHtml.value = result;

        const previewIframe = document.getElementById('preview-iframe');
        if (previewIframe) {
            previewIframe.srcdoc = result;
        }

        const originalText = generateBtn.textContent;
        generateBtn.textContent = '✨ Template Generated!';
        setTimeout(() => { generateBtn.textContent = originalText; }, 1500);
    }

    generateBtn.addEventListener('click', generateHtml);

    // Initial generate on load
    generateHtml();

    copyBtn.addEventListener('click', async () => {
        if (!outputHtml.value) return;
        try {
            await navigator.clipboard.writeText(outputHtml.value);
            const originalText = copyBtn.innerHTML;
            copyBtn.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align: middle; margin-right: 6px;"><polyline points="20 6 9 17 4 12"></polyline></svg> Copied!`;
            copyBtn.style.color = '#10b981';
            copyBtn.style.borderColor = '#10b981';
            setTimeout(() => {
                copyBtn.innerHTML = originalText;
                copyBtn.style.color = '';
                copyBtn.style.borderColor = '';
            }, 2000);
        } catch (err) {
            console.error('Failed to copy text', err);
        }
    });
});
