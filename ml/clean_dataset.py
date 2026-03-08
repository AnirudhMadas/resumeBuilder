import pandas as pd

df = pd.read_csv("Resume.csv")

df = df[["Resume_str","Category"]]

df = df.dropna()

df.to_csv("clean_resumes.csv",index=False)

print("Dataset cleaned")