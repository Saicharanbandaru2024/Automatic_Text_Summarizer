# =====================================================
# IMPORT LIBRARIES
# =====================================================

import torch
import pandas as pd
from sklearn.model_selection import train_test_split
from datasets import Dataset
from transformers import (
    T5Tokenizer,
    T5ForConditionalGeneration,
    Trainer,
    TrainingArguments,
    DataCollatorForSeq2Seq
)

# =====================================================
# LOAD DATASET
# =====================================================

CSV_FILE = "news_summary.csv"

df = pd.read_csv(CSV_FILE, encoding="latin-1")
df = df[["ctext", "headlines"]]
df.columns = ["article", "summary"]
df = df.dropna()

# 🔥 Use limited but bigger than before
SAMPLE_SIZE = min(1500, len(df))  
df = df.sample(SAMPLE_SIZE, random_state=42)

print("Training dataset size:", len(df))

# =====================================================
# TRAIN / VALID SPLIT
# =====================================================

train_df, val_df = train_test_split(df, test_size=0.1, random_state=42)

train_dataset = Dataset.from_pandas(train_df.reset_index(drop=True))
val_dataset = Dataset.from_pandas(val_df.reset_index(drop=True))

# =====================================================
# LOAD MODEL (lighter than base)
# =====================================================

MODEL_NAME = "t5-small"

tokenizer = T5Tokenizer.from_pretrained(MODEL_NAME)
model = T5ForConditionalGeneration.from_pretrained(MODEL_NAME)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
model.to(device)

# =====================================================
# TOKENIZATION
# =====================================================

MAX_INPUT_LEN = 512
MAX_TARGET_LEN = 100   # slightly longer summaries

def preprocess(examples):
    inputs = ["summarize: " + text for text in examples["article"]]

    model_inputs = tokenizer(
        inputs,
        max_length=MAX_INPUT_LEN,
        truncation=True
    )

    labels = tokenizer(
        examples["summary"],
        max_length=MAX_TARGET_LEN,
        truncation=True
    )

    model_inputs["labels"] = labels["input_ids"]
    return model_inputs

train_dataset = train_dataset.map(preprocess, batched=True)
val_dataset = val_dataset.map(preprocess, batched=True)

train_dataset = train_dataset.remove_columns(["article", "summary"])
val_dataset = val_dataset.remove_columns(["article", "summary"])

data_collator = DataCollatorForSeq2Seq(
    tokenizer=tokenizer,
    model=model
)

# =====================================================
# TRAINING ARGUMENTS (Balanced Version)
# =====================================================

training_args = TrainingArguments(
    output_dir="./t5_summarizer",

    num_train_epochs=2,                 # 🔥 better than 1 but faster than 4
    per_device_train_batch_size=4,
    per_device_eval_batch_size=4,

    evaluation_strategy="epoch",
    save_strategy="epoch",

    learning_rate=4e-5,                 # slightly stronger learning
    weight_decay=0.01,

    logging_steps=100,
    save_total_limit=1,

    fp16=torch.cuda.is_available(),
    report_to="none"
)

# =====================================================
# TRAIN
# =====================================================

trainer = Trainer(
    model=model,
    args=training_args,
    train_dataset=train_dataset,
    eval_dataset=val_dataset,
    data_collator=data_collator,
    tokenizer=tokenizer
)

print("\n🚀 Training Started...\n")
trainer.train()
print("\n✅ Training Completed!\n")

trainer.save_model("./t5_summarizer")
tokenizer.save_pretrained("./t5_summarizer")