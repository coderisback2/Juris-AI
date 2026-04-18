from flask import Flask, request, jsonify
import pickle

app = Flask(__name__)

# model load
model = pickle.load(open("case_model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

# law dictionary
law_dict = {
    "Cyber Crime": "IT Act 2000 - Section 66",
    "Theft": "IPC Section 378",
    "Fraud": "IPC Section 420",
    "Domestic Violence": "Domestic Violence Act 2005"
}

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    text = data["text"]

    text_vec = vectorizer.transform([text])
    prediction = model.predict(text_vec)[0]

    law = law_dict.get(prediction, "Not Found")

    return jsonify({
        "case_type": prediction,
        "law": law
    })

if __name__ == "__main__":
    app.run(debug=True)