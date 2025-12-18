from fastapi import FastAPI 
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, ConfigDict
from SemanticSearchFunction import late_fusion_search
import json

app = FastAPI()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)
class querySearch(BaseModel):
    model_config= ConfigDict(extra="forbid")
    query : str

@app.get("/")
async def root():
    return {"message": "Hello World"}

@app.get("/surah/{surah_id}")
async def get_surah(surah_id):
    with open(f"quran-json/surah/{surah_id}.json" , "r" , encoding="utf-8") as surah :
        content = surah.read()
        result = json.loads(content)
        return result
    
@app.post('/search/')
async def get_search_result(req :querySearch):
    search_result = late_fusion_search(req.query)
    return search_result






