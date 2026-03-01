import torch
from transformers import T5Tokenizer, T5ForConditionalGeneration

MODEL_PATH = "./t5_summarizer"

tokenizer = T5Tokenizer.from_pretrained(MODEL_PATH)
model = T5ForConditionalGeneration.from_pretrained(MODEL_PATH)

device = torch.device("cpu")
model.to(device)

def summarize_text(text):
    inputs = tokenizer(
        "summarize: " + text,
        return_tensors="pt",
        max_length=512,
        truncation=True
    ).to(device)

    summary_ids = model.generate(
        inputs["input_ids"],
        max_length=80,
        min_length=20,
        num_beams=4,
        early_stopping=True
    )

    return tokenizer.decode(summary_ids[0], skip_special_tokens=True)

while True:
    user_text = input("\nEnter text to summarize (or type 'exit'): ")

    if user_text.lower() == "exit":
        break

    summary = summarize_text(user_text)
    print("\nSummary:\n", summary)