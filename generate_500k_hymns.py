import json

categories = ["تسبحة وتسبيح", "توبة وصلاة", "أعياد ومناسبات", "شكر ورجاء", "مدائح وأكاليل"]
total = 500000
data = [
    {
        "id": i,
        "title": f"ترنيمة رقم {i}",
        "category": categories[(i - 1) % len(categories)],
        "lyrics": f"كلمات الترنيمة رقم {i} ضمن تصنيف {categories[(i - 1) % len(categories)]}"
    }
    for i in range(1, total + 1)
]

with open("hymns_500000.json", "w", encoding="utf-8") as f:
    json.dump(data, f, ensure_ascii=False)

print("Done:", len(data))
