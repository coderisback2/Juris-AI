import pickle

# Load trained model & vectorizer
model = pickle.load(open("case_model.pkl", "rb"))
vectorizer = pickle.load(open("vectorizer.pkl", "rb"))

# -----------------------------
# COURT FUNCTION
# -----------------------------
def get_court(case_type):
    if case_type == "Civil":
        return "District Court"
    elif case_type == "Criminal":
        return "Sessions Court"
    elif case_type == "Family":
        return "Family Court"
    elif case_type == "Cyber Crime":
        return "Cyber Crime Court"
    elif case_type == "Domestic Violence":
        return "Magistrate Court"
    else:
        return "High Court"

# -----------------------------
# LAW + SECTION FUNCTION
# -----------------------------
def get_law_section(case_type):
    if case_type == "Criminal":
        return "Indian Penal Code (IPC)", "Section 302 / 420"
    elif case_type == "Civil":
        return "Civil Procedure Code (CPC)", "Section 9"
    elif case_type == "Family":
        return "Hindu Marriage Act", "Section 13"
    elif case_type == "Cyber Crime":
        return "IT Act 2000", "Section 66"
    elif case_type == "Domestic Violence":
        return "Domestic Violence Act 2005", "Section 12"
    else:
        return "Constitution of India", "Article 226"

# -----------------------------
# SUCCESS FUNCTION (SMART)
# -----------------------------
def get_success(case_text, case_type):
    text = case_text.lower()

    # HIGH success
    if "proof" in text or "evidence" in text or "recording" in text:
        return "High"

    # LOW success
    elif "no proof" in text or "false" in text or "doubt" in text:
        return "Low"

    # Case-type based logic
    if case_type == "Cyber Crime":
        if "hacked" in text or "fraud" in text:
            return "Medium"
        else:
            return "Low"

    elif case_type == "Domestic Violence":
        if "injury" in text or "medical" in text:
            return "High"
        else:
            return "Medium"

    elif case_type == "Criminal":
        if "murder" in text or "weapon" in text:
            return "High"
        else:
            return "Medium"

    elif case_type == "Civil":
        return "Medium"

    elif case_type == "Family":
        return "Medium"

    else:
        return "Low"

# -----------------------------
# MAIN LOOP (MULTIPLE INPUT)
# -----------------------------
while True:
    user_input = input("\nEnter your case (type 'exit' to stop): ")

    if user_input.lower() == "exit":
        print("Program Ended.")
        break

    # ML Prediction
    vector_input = vectorizer.transform([user_input])
    case_type = model.predict(vector_input)[0]

    # Extra outputs
    court = get_court(case_type)
    law, section = get_law_section(case_type)
    success = get_success(user_input, case_type)

    # FINAL OUTPUT
    print("\n🔎 RESULT:")
    print("Case Type:", case_type)
    print("Relevant Law:", law)
    print("Section:", section)
    print("Recommended Court:", court)
    print("Success Chance:", success)