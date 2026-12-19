let noClickCount = 0;
const MAX_NO_CLICKS = 3;

const yesButton = document.getElementById('yesBtn');
const noButton = document.getElementById('noBtn');
const warningMessage = document.getElementById('warningMessage');

function showRatingPage() {
    document.querySelector('main').innerHTML = `
        <section class="rating-card" aria-labelledby="ratingTitle">
            <p class="eyebrow">hasil penilaian resmi dari hati aku</p>
            <h1 id="ratingTitle">Pacarku: sangat menggemaskan</h1>

            <div class="score" role="meter" aria-label="Rating keseluruhan pacarku" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
                <div class="score-copy">
                    <span class="score-number">100%</span>
                    <span class="score-caption">tanpa minus</span>
                </div>
            </div>

            <h2 class="quality-title">Nilai pacarku</h2>
            <ul class="quality-list" aria-label="Penilaian sifat pacar">
                <li class="quality-item">
                    <div class="quality-heading"><span>Baik hati</span><strong>100%</strong></div>
                    <div class="quality-meter" role="meter" aria-label="Baik hati" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
                        <span class="quality-meter-fill" aria-hidden="true"></span>
                    </div>
                </li>
                <li class="quality-item">
                    <div class="quality-heading"><span>Lucu banget</span><strong>100%</strong></div>
                    <div class="quality-meter" role="meter" aria-label="Lucu banget" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
                        <span class="quality-meter-fill" aria-hidden="true"></span>
                    </div>
                </li>
                <li class="quality-item">
                    <div class="quality-heading"><span>Imut pol</span><strong>100%</strong></div>
                    <div class="quality-meter" role="meter" aria-label="Imut pol" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
                        <span class="quality-meter-fill" aria-hidden="true"></span>
                    </div>
                </li>
                <li class="quality-item">
                    <div class="quality-heading"><span>Paling gemas</span><strong>100%</strong></div>
                    <div class="quality-meter" role="meter" aria-label="Paling gemas" aria-valuemin="0" aria-valuemax="100" aria-valuenow="100">
                        <span class="quality-meter-fill" aria-hidden="true"></span>
                    </div>
                </li>
            </ul>

            <p class="verdict"><strong>Kesimpulannya:</strong> aku beruntung banget bisa sama kamu.</p>

            <button id="resetBtn" class="btn btn-yes" type="button">Baca lagi dong</button>
        </section>
    `;

    const resetBtn = document.getElementById('resetBtn');
    resetBtn.addEventListener('click', () => {
        window.location.reload();
    });
}

function handleNoClick() {
    noClickCount++;

    if (noClickCount === 1) {
        warningMessage.textContent = 'Serius nih? Aku masih tunggu dua kali kesempatan.';
        noButton.textContent = 'Belum, masih mikir';
    } else if (noClickCount === 2) {
        warningMessage.textContent = 'Nyesel nih. Tinggal satu peluang, ya.';
        noButton.textContent = 'Mikir agak lama';
    } else if (noClickCount === MAX_NO_CLICKS) {
        noButton.remove();
        warningMessage.textContent = 'Oke, sekarang pilihannya cuma satu.';
        yesButton.focus();
    }
}

yesButton.addEventListener('click', showRatingPage);
noButton.addEventListener('click', handleNoClick);
