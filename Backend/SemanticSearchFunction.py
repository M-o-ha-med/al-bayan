import json
from sentence_transformers import SentenceTransformer
from faiss import read_index
from collections import defaultdict
from dotenv import load_dotenv
import os
import requests


#Inisialisasi model dan index
load_dotenv()
api_key= os.getenv('JINA_API_KEY')
model = SentenceTransformer('intfloat/multilingual-e5-small')
translation_index = read_index("VectorDataTranslation.index")
tafseer_index = read_index("VectorDataTafseer.index")

with open('metadata.json','r', encoding='utf-8') as file :
   metadata = json.load(file)



def search_ayat(query ,top_k, index):
  embedded_query = model.encode([query] , normalize_embeddings=True).astype("float32")
  D, I = index.search(embedded_query, top_k)  # D=distances, I=ids
  return [(int(I[0][r]), float(D[0][r])) for r in range (top_k)]

def rrf_fusion(trans_res , tafs_res , top_k=20):
  fused = defaultdict(float)

  for rank, (doc_id , _) in enumerate(trans_res, start=1):
    fused[doc_id] += 1 * (1.0/ (top_k + rank))

  for rank, (doc_id, _) in enumerate(tafs_res, start=1):
    fused[doc_id] += 1 * (1.0/ (top_k + rank))

  return sorted(fused.items() , key= lambda x : x[1], reverse=True)

def rerank_search_result(query,doc,top_k=10):
  data = {
    "model": "jina-reranker-v3",
    "query": query,
    "top_n": top_k,
    "documents": doc,
    "return_documents": False
  }

  response = requests.post(
      "https://api.jina.ai/v1/rerank",
      headers={"Content-Type": "application/json", "Authorization": f"Bearer {api_key}"},
      data=json.dumps(data)
  )

  return response.json()


def late_fusion_search(query, top_k=60, top_k_final=10,translation_index=translation_index, tafseer_index=tafseer_index):
  translation_results = search_ayat(query, top_k, translation_index)
  tafseer_results = search_ayat(query, top_k, tafseer_index)

  fused_result = rrf_fusion(translation_results, tafseer_results)


  cand_ids = [str(doc_id) for doc_id, _ in fused_result]

  docs = [f"Translation: {metadata[doc_id]['translation']}\nTafseer: {metadata[doc_id]['tafseer']}" for doc_id in cand_ids]

  reranked = rerank_search_result(query,docs)

  print(reranked['results'])

  final_ids = []

  for result in reranked['results']:
     final_ids.append(cand_ids[result['index']])

  results =  []
  for doc_id in final_ids:
        results.append({
            "SurahName": metadata[doc_id]['surah_name'],
            "SurahNumber": metadata[doc_id]['surah'],
            "VerseNumber": metadata[doc_id]['ayah_number'],
            "VerseContent" : metadata[doc_id]['ayat_content'],
            "VerseTranslation": metadata[doc_id]['translation'],
            "VerseTafseer": metadata[doc_id]['tafseer'],
  })

  return results


print(late_fusion_search('ayat tentang hutang'))