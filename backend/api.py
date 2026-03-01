# =====================================================
# IMPORT LIBRARIES
# =====================================================

import torch
from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from transformers import BartTokenizer, BartForConditionalGeneration
import PyPDF2
import docx
import io

# =====================================================
# INITIALIZE FASTAPI
# =====================================================

app = FastAPI()

# Allow React frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # React app
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =====================================================
# LOAD PRETRAINED BART MODEL
# =====================================================

MODEL_NAME = "facebook/bart-large-cnn"

print("Loading model... Please wait.")

tokenizer = BartTokenizer.from_pretrained(MODEL_NAME)
model = BartForConditionalGeneration.from_pretrained(MODEL_NAME)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

print("Model loaded successfully.")

# =====================================================
# TEXT EXTRACTION FUNCTIONS
# =====================================================

def extract_text_from_pdf(file_bytes):
    pdf_reader = PyPDF2.PdfReader(io.BytesIO(file_bytes))
    text = ""
    for page in pdf_reader.pages:
        text += page.extract_text() + "\n"
    return text

def extract_text_from_docx(file_bytes):
    doc = docx.Document(io.BytesIO(file_bytes))
    text = ""
    for para in doc.paragraphs:
        text += para.text + "\n"
    return text

# =====================================================
# SUMMARIZATION FUNCTION
# =====================================================

def summarize_text(text):
    inputs = tokenizer(
        text,
        return_tensors="pt",
        max_length=1024,
        truncation=True
    ).to(device)

    summary_ids = model.generate(
        inputs["input_ids"],
        max_length=150,
        min_length=50,
        num_beams=4,
        no_repeat_ngram_size=3,
        length_penalty=2.0,
        early_stopping=True
    )

    return tokenizer.decode(summary_ids[0], skip_special_tokens=True)

# =====================================================
# API ROUTES
# =====================================================

@app.get("/")
def home():
    return {"message": "AI Document Summarizer API Running 🚀"}

@app.post("/summarize")
async def summarize(file: UploadFile = File(...)):
    try:
        contents = await file.read()

        # Determine file type
        if file.filename.endswith(".pdf"):
            text = extract_text_from_pdf(contents)
        elif file.filename.endswith(".docx"):
            text = extract_text_from_docx(contents)
        else:
            return {"error": "Unsupported file format. Upload PDF or DOCX."}

        if not text.strip():
            return {"error": "No readable text found in document."}

        summary = summarize_text(text)

        return {"summary": summary}

    except Exception as e:
        return {"error": str(e)}