let words = [

{tr:"Hayır", ku:"نەخێر"},
{tr:"Evet", ku:"بەڵێ"},
{tr:"Merhaba", ku:"سڵاو"},
{tr:"Günaydın", ku:"بەیانی باش"},
{tr:"İyi akşamlar", ku:"ئێوارە باش"},
{tr:"Hoş geldin", ku:"بەخێربێیت"},
{tr:"Güle güle", ku:"خواحافیز"},
{tr:"Teşekkür ederim", ku:"سوپاس"},
{tr:"Lütfen", ku:"تکایە"},
{tr:"Özür dilerim", ku:"ببورە"},

{tr:"Su", ku:"ئاو"},
{tr:"Ekmek", ku:"نان"},
{tr:"Çay", ku:"چا"},
{tr:"Kahve", ku:"قاوە"},
{tr:"Süt", ku:"شیر"},
{tr:"Yemek", ku:"خواردن"},
{tr:"Elma", ku:"سێو"},
{tr:"Meyve", ku:"میوە"},
{tr:"Sebze", ku:"سەوزە"},

{tr:"Ev", ku:"ماڵ"},
{tr:"Oda", ku:"ژوور"},
{tr:"Kapı", ku:"دەرگا"},
{tr:"Pencere", ku:"پەنجەرە"},
{tr:"Masa", ku:"مێز"},
{tr:"Sandalye", ku:"کورسی"},
{tr:"Yatak", ku:"جێخەو"},

{tr:"Anne", ku:"دایک"},
{tr:"Baba", ku:"باوک"},
{tr:"Çocuk", ku:"منداڵ"},
{tr:"Kardeş", ku:"برا / خوشک"},
{tr:"Arkadaş", ku:"هاوڕێ"},
{tr:"Aile", ku:"خێزان"},

{tr:"Okul", ku:"قوتابخانە"},
{tr:"Öğretmen", ku:"مامۆستا"},
{tr:"Öğrenci", ku:"خوێندکار"},
{tr:"Kitap", ku:"کتێب"},
{tr:"Kalem", ku:"پێنووس"},

{tr:"Araba", ku:"ئۆتۆمبێل"},
{tr:"Otobüs", ku:"پاس"},
{tr:"Yol", ku:"ڕێگا"},
{tr:"Şehir", ku:"شار"},
{tr:"Köy", ku:"گوند"},

{tr:"Büyük", ku:"گەورە"},
{tr:"Küçük", ku:"بچووک"},
{tr:"Güzel", ku:"جوان"},
{tr:"Çirkin", ku:"ناجوان"},
{tr:"Yeni", ku:"نوێ"},
{tr:"Eski", ku:"کۆن"},

{tr:"Bugün", ku:"ئەمڕۆ"},
{tr:"Yarın", ku:"سبەی"},
{tr:"Dün", ku:"دوێنێ"},
{tr:"Sabah", ku:"بەیانی"},
{tr:"Gece", ku:"شەو"},

{tr:"Gel", ku:"وەرە"},
{tr:"Git", ku:"بڕۆ"},
{tr:"Otur", ku:"دانیشە"},
{tr:"Kalk", ku:"هەستە"},
{tr:"Bak", ku:"سەیر بکە"},
{tr:"Dinle", ku:"گوێ بگرە"},
{tr:"Konuş", ku:"قسە بکە"},
{tr:"Yaz", ku:"بنوسە"},
{tr:"Oku", ku:"بخوێنەوە"}
<!DOCTYPE html>
<html lang="ku">
<head>
  <meta charset="UTF-8">
  <title>Words</title>
</head>
<body>
  <h1>وشەکان</h1>

  <p>Gull (گوڵ)</p>
  <p>Gom (گۆم)</p>
  <p>Aw (ئاو)</p>
  <p>Mal (ماڵ)</p>
  <p>Xor (خۆر)</p>
  <p>Mang (مانگ)</p>
  <p>Astera (ئەستێرە)</p>
  <p>Dar (دار)</p>
</body>
background-color:#f5f5f5 text-align:center

}

h1 {
  color: #0066cc;
  font-size: 40px;
}

p {
  color: #444;
  font-size: 20px;
}

button {
  background-color: #0066cc;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: #004999;
}

        .container {
            max-width: 700px;
            margin: auto;
            background: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 0 10px rgba(0,0,0,.1);
        }

        .word {
            display: inline-block;
            margin: 10px;
            padding: 12px 20px;
            background: #4CAF50;
            color: white;
            border-radius: 8px;
            font-size: 20px;
        }
    </style>
</head>
<body>
<script>
function searchWord(){

    let input = document.getElementById("search");
    let filter = input.value.toLowerCase();

    let table = document.getElementById("words");
    let rows = table.getElementsByTagName("tr");

    for(let i = 1; i < rows.length; i++){

        let text = rows[i].innerText.toLowerCase();

        if(text.includes(filter)){
            rows[i].style.display = "";
        }else{
            rows[i].style.display = "none";
        }
    }
}
</script>
</html>


























body {
  background-color: #f5f5f5;  text-align: center;
}

h1 {
  color: #0066cc;
  font-size: 40px;
}

p {
  color: #444;
  font-size: 20px;
}

button {
  background-color: #0066cc;
  color: white;
  padding: 10px 20px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
}

button:hover {
  background-color: #004999;
}

        .container {
            max-width: 700px;
            margin: auto;
            background: white;
            padding: 20px;
            border-radius: 12px;
            box-shadow: 0 0 10px rgba(0,0,0,.1);
        }

        .word {
            display: inline-block;
            margin: 10px;
            padding: 12px 20px;
            background: #4CAF50;
            color: white;
            border-radius: 8px;
            font-size: 20px;
        }
    </style>
</head>
<body>
<script>
function searchWord(){

    let input = document.getElementById("search");
    let filter = input.value.toLowerCase();

    let table = document.getElementById("words");
    let rows = table.getElementsByTagName("tr");

    for(let i = 1; i < rows.length; i++){

        let text = rows[i].innerText.toLowerCase();

        if(text.includes(filter)){
            rows[i].style.display = "";
        }else{
            rows[i].style.display = "none";
        }
    }
}
</script>



