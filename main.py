from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse

app= FastAPI()
counter =0
app.mount("/static", StaticFiles(directory="static"), name="static")
@app.get("/")
def home():
    return FileResponse("static/index.html")

@app.get("/increase")
def increase():
    global counter
    counter+=1
    return {"count": counter}

@app.get("/decrease")
def decrease():
    global counter
    counter-=1
    return {"count": counter}

@app.get("/reset")
def reset():
    global counter
    counter=0
    return {"count": counter}
