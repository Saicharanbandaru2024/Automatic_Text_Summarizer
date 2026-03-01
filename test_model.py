import torch
from transformers import T5Tokenizer, T5ForConditionalGeneration

MODEL_PATH = "./t5_summarizer"

tokenizer = T5Tokenizer.from_pretrained(MODEL_PATH)
model = T5ForConditionalGeneration.from_pretrained(MODEL_PATH)

device = "cuda" if torch.cuda.is_available() else "cpu"
model.to(device)

def summarize(text):
    inputs = tokenizer(
        "summarize: " + text,
        return_tensors="pt",
        max_length=512,
        truncation=True
    ).to(device)

    output = model.generate(
        inputs["input_ids"],
        max_length=120,
        min_length=40,
        num_beams=4,
        early_stopping=True
    )

    return tokenizer.decode(output[0], skip_special_tokens=True)


while True:
    text = input("\nEnter text (type 'exit' to quit): ")
    if text.lower() == "exit":
        break

    print("\nSummary:\n", summarize(text))