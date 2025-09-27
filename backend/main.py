from typing import Optional,  List
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import SQLModel, Field, create_engine, Session, select
from pydantic import BaseModel

class Aluno(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    nome: str

class Nota(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    aluno_id: int 
    materia: str
    nota: float

class NotaCreate(BaseModel):
    aluno_id: int
    materia: str
    nota: float

# Data Base

DATABASE_URL = "sqlite:///./database.db"
engine = create_engine(DATABASE_URL, echo=False)

# app

app = FastAPI(title='Sistema de Notas')

#  CORS para funcionar o React

app.add_middleware(
        CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    SQLModel.metadata.create_all(engine)

# Rota do Aluno Esperto 

@app.post("/alunos", response_model=Aluno)
def create_aluno(aluno: Aluno):
    with Session(engine) as session:
        session.add(aluno)
        session.commit()
        session.refresh(aluno)
        return aluno
    

@app.get("/alunos", response_model=List[Aluno])
def list_alunos():
    with Session(engine) as session:
        return session.exec(select(Aluno)).all()

# Notas

@app.post("/notas", response_model=Nota)
def create_nota(nota_in: NotaCreate):
    with Session(engine) as session:
        aluno = session.get(Aluno, nota_in.aluno_id)
        if not aluno:
            raise HTTPException(status_code=404, detail="Aluno não encontrado")
        nota = Nota(aluno_id=nota_in.aluno_id, materia=nota_in.materia, nota=nota_in.nota)
        session.add(nota)
        session.commit()
        session.refresh(nota)
        return nota
    
@app.get("/notas/aluno/{aluno_id}", response_model=List[Nota])
def get_notas_aluno(aluno_id: int):
    with Session(engine) as session:
        return session.exec(select(Nota).where(Nota.aluno_id == aluno_id)).all()