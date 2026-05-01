import uvicorn
from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def read_root():
    return {"status": "Backend running!"}

if __name__ == "__main__":
    print("--- SERVER IS STARTING ---")
    uvicorn.run(app, host="127.0.0.1", port=8000)
