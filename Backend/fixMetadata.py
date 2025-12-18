import json

with open('metadata - Copy.json','r',encoding='utf-8') as file:
    data = file.read()
    metadata = json.loads(data)

def get_surah(surah_id):
    with open(f"quran-json/surah/{surah_id}.json" , "r" , encoding="utf-8") as surah :
        content = surah.read()
        result = json.loads(content)
        return result

for id in metadata:
    surah_number = str(metadata[id]['surah'])
    ayah_number = str(metadata[id]['ayah_number'])
    result =  get_surah(surah_number)
    metadata[id]['ayat_content'] = result[surah_number]["text"][ayah_number]
    metadata[id]['surah_name'] = result[surah_number]['name_latin']

with open('metadata.json','w',encoding='utf-8') as file:
    json.dump(metadata, file, ensure_ascii=False, indent = 2)


