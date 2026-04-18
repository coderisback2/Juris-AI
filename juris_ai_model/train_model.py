import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
import pickle


data = pd.read_excel("legal_dataset.xlsx")


data.columns = data.columns.str.strip()


texts = data["Text"]
labels = data["Case_Type"]


vectorizer = TfidfVectorizer()
X = vectorizer.fit_transform(texts)


model = LogisticRegression()
model.fit(X, labels)


test_text = ["Someone hacked my bank account"]
test_vec = vectorizer.transform(test_text)

prediction = model.predict(test_vec)

print("Predicted Case Type:", prediction[0])


pickle.dump(model, open("case_model.pkl", "wb"))
pickle.dump(vectorizer, open("vectorizer.pkl", "wb"))

print("Model Saved Successfully")