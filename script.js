// Elementlarni DOM'dan tanlab olamiz
const nameInp = document.getElementById('name-inp');
const surnameInp = document.getElementById('surname-inp');
const addBtn = document.getElementById('add-btn');
const talabalarList = document.getElementById('talabalar-list');

// Tugmaga hodisa tinglovchisini ulaymiz
addBtn.addEventListener('click', () => {
    // Inputlardagi qiymatlarni olamiz va tozalaymiz
    const ism = nameInp.value.trim();
    const familiya = surnameInp.value.trim();

    // Agar ikkala input bo'sh bo'lsa, ogohlantirish chiqaramiz
    if (!ism || !familiya) {
        alert("Iltimos, ism va familiyangizni kiriting!");
        return;
    }

    // Ro'yxat bo'sh bo'lsa, "Hozircha bo'sh" matnini o'chiramiz
    const emptyText = talabalarList.querySelector('.empty-text');
    if (emptyText) {
        talabalarList.removeChild(emptyText);
    }

    // Yangi talaba kartasini (div) yaratamiz
    const talabaCard = document.createElement('div');
    talabaCard.classList.add('talaba-card');

    // Karta ichidagi ma'lumotlar va o'chirish tugmasi HTML kodini yaratamiz
    talabaCard.innerHTML = `
        <div class="talaba-info">
            <strong>${ism}</strong> ${familiya}
        </div>
        <button class="delete-btn">
            <i class="fas fa-trash-alt"></i>
        </button>
    `;

    // Yangi kartani ro'yxatning tepasiga qo'shamiz (yangi kiritilgan birinchi turishi uchun)
    talabalarList.prepend(talabaCard);

    // Ma'lumot kiritilgandan keyin input ichini tozalash
    nameInp.value = '';
    surnameInp.value = '';

    // O'chirish tugmasiga hodisa tinglovchisini biriktiramiz
    const deleteBtn = talabaCard.querySelector('.delete-btn');
    deleteBtn.addEventListener('click', () => {
        // Tasdiqlash oynasini ko'rsatish
        if (confirm(`Haqiqatdan ham ${ism} ${familiya} talabasini o'chirmoqchimisiz?`)) {
            talabalarList.removeChild(talabaCard);
            
            // Agar ro'yxat butunlay bo'sh bo'lib qolsa, "Ro'yxat bo'sh" matnini qaytaramiz
            if (talabalarList.children.length === 0) {
                talabalarList.innerHTML = `<p class="empty-text">Hozircha ro'yxat bo'sh.</p>`;
            }
        }
    });
});