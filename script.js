const colors = document.querySelectorAll(".color");
const customColor = document.querySelector("#customColor");
const addCustom = document.querySelector("#addCustom");
const selectedColors = document.querySelector("#selectedColors");
const mixButton = document.querySelector("#mixButton");
const result = document.querySelector("#result");
const historyList = document.querySelector("#historyList");
const clearHistory = document.querySelector("#clearHistory");
const undoButton = document.querySelector("#undoButton");

let selected = [];

// Ranglar nomlari


const palette = [
    // Oq va och ranglar
    { color: "#F0F8FF", name: "Muzrang" },
    { color: "#FAEBD7", name: "Qadimiy oq" },
    { color: "#F0FFFF", name: "Och havorang" },
    { color: "#F5F5DC", name: "Bej" },
    { color: "#FFE4C4", name: "Och shaftoli" },
    { color: "#FFEB​​CD", name: "Bodomrang" },
    { color: "#FFF8DC", name: "Makkajo‘xorirang" },
    { color: "#FFFAF0", name: "Gulrang oq" },
    { color: "#F8F8FF", name: "Arvoh oq" },
    { color: "#F0FFF0", name: "Yalpiz oq" },
    { color: "#FFFFF0", name: "Fil suyagi" },
    { color: "#E6E6FA", name: "Lavanda" },
    { color: "#FFF0F5", name: "Lavanda pushti" },
    { color: "#FFFFE0", name: "Och sariq" },
    { color: "#F5FFFA", name: "Yalpiz krem" },
    { color: "#FFE4E1", name: "Xira pushti" },
    { color: "#FDF5E6", name: "Eski to‘r" },
    { color: "#FFF5EE", name: "Chig‘anoq oq" },
    { color: "#FFFAFA", name: "Qor oq" },
    { color: "#F5F5F5", name: "Tutunrang oq" },
    { color: "#FFFFFF", name: "Oq" },

    // Qizil va pushti ranglar
    { color: "#CD5C5C", name: "Hind qizili" },
    { color: "#F08080", name: "Och marjon" },
    { color: "#FA8072", name: "Lososrang" },
    { color: "#E9967A", name: "To‘q lososrang" },
    { color: "#FFA07A", name: "Och lososrang" },
    { color: "#DC143C", name: "To‘q qirmizi" },
    { color: "#FF0000", name: "Qizil" },
    { color: "#B22222", name: "G‘isht qizil" },
    { color: "#8B0000", name: "To‘q qizil" },
    { color: "#FFC0CB", name: "Pushti" },
    { color: "#FFB6C1", name: "Och pushti" },
    { color: "#FF69B4", name: "Issiq pushti" },
    { color: "#FF1493", name: "To‘q pushti" },
    { color: "#C71585", name: "O‘rtacha binafsha-qizil" },
    { color: "#DB7093", name: "Xira binafsha-qizil" },

    // Sariq va to‘q sariq ranglar
    { color: "#FFA500", name: "To‘q sariq" },
    { color: "#FF8C00", name: "To‘q apelsinrang" },
    { color: "#FF4500", name: "Olovrang" },
    { color: "#FF6347", name: "Pomidor rang" },
    { color: "#FF7F50", name: "Marjonrang" },
    { color: "#FFD700", name: "Oltinrang" },
    { color: "#DAA520", name: "Oltin tayoqcha" },
    { color: "#FFFF00", name: "Sariq" },
    { color: "#ADFF2F", name: "Yashil-sariq" },
    { color: "#F0E68C", name: "Xaki" },
    { color: "#BDB76B", name: "To‘q xaki" },
    { color: "#EEE8AA", name: "Och oltinrang" },
    { color: "#FAFAD2", name: "Och oltin-sariq" },
    { color: "#FFFACD", name: "Limonrang" },
    { color: "#FFEFD5", name: "Papayya kremi" },
    { color: "#FFE4B5", name: "Mokasin" },
    { color: "#FFDAB9", name: "Shaftolirang" },
    { color: "#FFDEAD", name: "Navaxo oq" },

    // Yashil ranglar
    { color: "#008000", name: "Yashil" },
    { color: "#006400", name: "To‘q yashil" },
    { color: "#7FFF00", name: "Sariq-yashil" },
    { color: "#7CFC00", name: "Maysarang" },
    { color: "#00FF00", name: "Och yashil" },
    { color: "#32CD32", name: "Laym yashil" },
    { color: "#98FB98", name: "Och bahor yashili" },
    { color: "#90EE90", name: "Och yashil" },
    { color: "#00FA9A", name: "O‘rtacha bahor yashili" },
    { color: "#00FF7F", name: "Bahor yashili" },
    { color: "#3CB371", name: "O‘rtacha dengiz yashili" },
    { color: "#2E8B57", name: "Dengiz yashili" },
    { color: "#228B22", name: "O‘rmon yashili" },
    { color: "#9ACD32", name: "Sariq-yashil" },
    { color: "#6B8E23", name: "Zaytun novdasi" },
    { color: "#808000", name: "Zaytunrang" },
    { color: "#556B2F", name: "To‘q zaytun yashili" },
    { color: "#66CDAA", name: "O‘rtacha akvamarin" },
    { color: "#8FBC8F", name: "Xira dengiz yashili" },
    { color: "#20B2AA", name: "Och dengizrang" },

    // Ko‘k va havoranglar
    { color: "#00FFFF", name: "Aqua" },
    { color: "#00FFFF", name: "Moviy (Cyan)" },
    { color: "#008080", name: "Havorang-yashil" },
{ color: "#008B8B", name: "To‘q havorang-yashil" },
    { color: "#00CED1", name: "To‘q firuza" },
    { color: "#40E0D0", name: "Firuza" },
    { color: "#48D1CC", name: "O‘rtacha firuza" },
    { color: "#AFEEEE", name: "Och firuza" },
    { color: "#E0FFFF", name: "Och moviy" },
    { color: "#ADD8E6", name: "Och ko‘k" },
    { color: "#87CEFA", name: "Och osmonrang" },
    { color: "#87CEEB", name: "Osmonrang" },
    { color: "#B0E0E6", name: "Kukunrang ko‘k" },
    { color: "#00BFFF", name: "Chuqur osmonrang" },
    { color: "#1E90FF", name: "Dodger ko‘k" },
    { color: "#6495ED", name: "Makkajo‘xori guli ko‘ki" },
    { color: "#4682B4", name: "Po‘latrang ko‘k" },
    { color: "#5F9EA0", name: "Kadet ko‘k" },
    { color: "#0000FF", name: "Ko‘k" },
    { color: "#0000CD", name: "O‘rtacha ko‘k" },
    { color: "#00008B", name: "To‘q ko‘k" },
    { color: "#000080", name: "To‘q moviy" },
    { color: "#191970", name: "Yarim tun ko‘ki" },
    { color: "#4169E1", name: "Qirollik ko‘ki" },
    { color: "#6A5ACD", name: "Shifer ko‘ki" },
    { color: "#483D8B", name: "To‘q shifer ko‘ki" },
    { color: "#7B68EE", name: "O‘rtacha shifer ko‘ki" },
    { color: "#778899", name: "Och shifer-kulrang" },
    { color: "#708090", name: "Shifer-kulrang" },
    { color: "#2F4F4F", name: "To‘q shifer-kulrang" },

    // Binafsha ranglar
    { color: "#800080", name: "Binafsha" },
    { color: "#8A2BE2", name: "Ko‘k-binafsha" },
    { color: "#9400D3", name: "To‘q binafsha" },
    { color: "#9932CC", name: "To‘q orxideya" },
    { color: "#BA55D3", name: "O‘rtacha orxideya" },
    { color: "#DA70D6", name: "Orxideya" },
    { color: "#DDA0DD", name: "Olxo‘ri rang" },
    { color: "#EE82EE", name: "Siyohrang" },
    { color: "#9370DB", name: "O‘rtacha binafsha" },
    { color: "#663399", name: "Rebekka binafsha" },
    { color: "#4B0082", name: "Indigo" },

    // Jigarrang ranglar
    { color: "#A52A2A", name: "Jigarrang" },
    { color: "#8B4513", name: "Egar jigarrang" },
    { color: "#D2691E", name: "Shokoladrang" },
    { color: "#CD853F", name: "Peru rang" },
    { color: "#A0522D", name: "Sienna" },
    { color: "#8B4513", name: "To‘q jigarrang" },
    { color: "#BC8F8F", name: "Pushti-jigarrang" },
    { color: "#DEB887", name: "Yog‘ochrang" },
    { color: "#D2B48C", name: "Och jigarrang" },
    { color: "#F5DEB3", name: "Bug‘doyrang" },

    // Kulrang ranglar
    { color: "#000000", name: "Qora" },
    { color: "#696969", name: "Xira kulrang" },
    { color: "#808080", name: "Kulrang" },
    { color: "#A9A9A9", name: "To‘q och kulrang" },
    { color: "#C0C0C0", name: "Kumushrang" },
    { color: "#D3D3D3", name: "Och kulrang" },
    { color: "#DCDCDC", name: "Geynsboro kulrang" },

    // Boshqa ranglar
    { color: "#F4A460", name: "Qumrang" },
    { color: "#FAF0E6", name: "Zig‘irrang" },
    { color: "#F5DEB3", name: "Bug‘doyrang" },
    { color: "#FF00FF", name: "Magenta" },
    // Qo‘shimcha standart rang nomlari
    { color: "#7FFFD4", name: "Aquamarine — Akvamarin" },
    { color: "#B8860B", name: "To‘q oltinrang" },
    { color: "#A9A9A9", name: "Dark Grey — To‘q kulrang" },
    { color: "#8B008B", name: "To‘q magenta" },
    { color: "#2F4F4F", name: "To‘q shifer-kulrang" },
    { color: "#696969", name: "Dim Grey — Xira kulrang" },
    { color: "#FF00FF", name: "Fuchsia — Fuksiya" },
    { color: "#808080", name: "Grey — Kulrang" },
    { color: "#D3D3D3", name: "Light Grey — Och kulrang" },
    { color: "#778899", name: "Och shifer-kulrang" },
    { color: "#B0C4DE", name: "Och po‘latrang ko‘k" },
    { color: "#FFFFE0", name: "Light Yellow — Och sariq" },
    { color: "#800000", name: "Maroon — To‘q qizil" },
    { color: "#708090", name: "Slate Grey — Shifer-kulrang" },
    { color: "#D8BFD8", name: "Thistle — Och olxo‘ri rang" },
    { color: "#808080", name: "Grey — Kulrang" },
    { color: "#2F4F4F", name: "Dark Slate Grey — To‘q shifer-kulrang" },
    { color: "#D3D3D3", name: "Light Grey — Och kulrang" },
    { color: "#778899", name: "Light Slate Grey — Och shifer-kulrang" }
];


// Rangning nomini aniqlash

function getColorName(color) {

    let r = parseInt(color.slice(1, 3), 16);
    let g = parseInt(color.slice(3, 5), 16);
    let b = parseInt(color.slice(5, 7), 16);

    let closest = palette[0];
    let minDistance = Infinity;

    palette.forEach(item => {

        let pr = parseInt(item.color.slice(1, 3), 16);
        let pg = parseInt(item.color.slice(3, 5), 16);
        let pb = parseInt(item.color.slice(5, 7), 16);

        let distance =
            (r - pr) ** 2 +
            (g - pg) ** 2 +
            (b - pb) ** 2;

        if (distance < minDistance) {
            minDistance = distance;
            closest = item;
        }

    });

    return closest.name;
}

// Matn uchun mos rangni tanlash

function getTextColor(color) {

    let r = parseInt(color.slice(1, 3), 16);
    let g = parseInt(color.slice(3, 5), 16);
    let b = parseInt(color.slice(5, 7), 16);

    let brightness = (r * 299 + g * 587 + b * 114) / 1000;

    return brightness > 150 ? "#000000" : "#FFFFFF";
}

// Rang qo'shish

function addColor(color) {

    if (selected.includes(color)) return;

    selected.push(color);
    showSelected();
}

// Tanlangan ranglarni ko'rsatish

function showSelected() {

    selectedColors.innerHTML = "";

    if (selected.length === 0) {
        selectedColors.textContent = "Hozircha rang tanlanmagan";
        return;
    }

    selected.forEach((color, index) => {

        const item = document.createElement("div");
        item.className = "selected-item";
        item.style.background = color;
        item.style.color = getTextColor(color);

        const name = document.createElement("span");
        name.textContent = getColorName(color);

        const remove = document.createElement("button");
        remove.textContent = "×";
        remove.style.color = getTextColor(color);

        remove.addEventListener("click", function() {
            selected.splice(index, 1);
            showSelected();
        });

        item.append(name, remove);
        selectedColors.appendChild(item);

    });

}

// Asosiy ranglarni tanlash

colors.forEach(color => {

    color.addEventListener("click", function() {
        addColor(color.dataset.color.toUpperCase());
    });

});

// Maxsus rang qo'shish

addCustom.addEventListener("click", function() {
    addColor(customColor.value.toUpperCase());
});

// Oxirgi rangni bekor qilish

undoButton.addEventListener("click", function() {

    selected.pop();
    showSelected();

});

// Ranglarni aralashtirish

mixButton.addEventListener("click", function() {

    if (selected.length < 2) {
        result.textContent = "Kamida 2 ta rang tanlang!";
        result.style.background = "#080D0B";
        result.style.color = "#FFFFFF";
        return;
    }

    let r = 0;
    let g = 0;
    let b = 0;

    selected.forEach(color => {

        r += parseInt(color.slice(1, 3), 16);
        g += parseInt(color.slice(3, 5), 16);
        b += parseInt(color.slice(5, 7), 16);

    });

    r = Math.round(r / selected.length);
    g = Math.round(g / selected.length);
    b = Math.round(b / selected.length);
const mixedColor = "#" +
        [r, g, b].map(value =>
            value.toString(16).padStart(2, "0")
        ).join("").toUpperCase();

    const name = getColorName(mixedColor);

    result.style.background = mixedColor;
    result.style.color = getTextColor(mixedColor);
    result.textContent = name;

    addHistory(mixedColor);

});

// Natijalarni tarixga qo'shish

function addHistory(color) {

    if (historyList.textContent === "") {
        historyList.innerHTML = "";
    }

    const item = document.createElement("div");
    item.className = "history-item";
    item.style.background = color;
    item.style.color = getTextColor(color);

    const info = document.createElement("div");
    info.className = "history-info";

    const name = document.createElement("strong");
    name.textContent = getColorName(color);

    const code = document.createElement("small");
    code.textContent = "HEX: " + color;

    const copyButton = document.createElement("button");
    copyButton.textContent = "Nusxalash";

    copyButton.addEventListener("click", async function() {
        try {
            await navigator.clipboard.writeText(color);
            copyButton.textContent = "Nusxalandi ✓";
        } catch (error) {
            copyButton.textContent = "Nusxalash amalga oshmadi";
        }
    });

    info.append(name, code);
    item.append(info, copyButton);

    historyList.prepend(item);
}
        
   

// Tarixni tozalash

clearHistory.addEventListener("click", function() {

    historyList.innerHTML = "";

});