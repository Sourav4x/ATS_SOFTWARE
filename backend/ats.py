# ats.py
# ✅ FINAL GENERALIZED ATS PARSER & MATCHER + AI RESUME GENERATOR (OCR ENABLED)
# app.py (Your Python backend file)
# app.py (Your Python backend file)

import re
import docx
import spacy
from PyPDF2 import PdfReader
from pdfminer.high_level import extract_text as pdfminer_extract
from sklearn.feature_extraction.text import TfidfVectorizer, ENGLISH_STOP_WORDS
from pdf2image import convert_from_path
import pytesseract
import sys, json
import os

# Load SpaCy model
try:
    nlp = spacy.load("en_core_web_sm")
except OSError:
    print("Downloading en_core_web_sm model...", file=sys.stderr)
    from spacy.cli import download
    download("en_core_web_sm")
    nlp = spacy.load("en_core_web_sm")


# 1. --- Resume Text Extraction ---
def extract_text_from_docx(file_path):
    """Extracts text from a .docx file."""
    try:
        doc = docx.Document(file_path)
        return "\n".join([para.text for para in doc.paragraphs])
    except Exception as e:
        print(f"Error reading DOCX: {e}", file=sys.stderr)
        return ""

def extract_text_from_pdf(file_path):
    """Tries PyPDF2 first, falls back to pdfminer, and then to OCR for scanned PDFs."""
    text = ""
    try:
        reader = PdfReader(file_path)
        text = "\n".join([page.extract_text() for page in reader.pages if page.extract_text()])
        if text.strip():
            return text
    except Exception:
        pass

    try:
        text = pdfminer_extract(file_path)
        if text.strip():
            return text
    except Exception:
        pass

    # Fallback to OCR for scanned PDFs
    try:
        pages = convert_from_path(file_path)
        text = ""
        for page in pages:
            text += pytesseract.image_to_string(page)
        return text
    except Exception as e:
        print(f"OCR failed: {e}", file=sys.stderr)
        return ""


# 2. --- General Skill Extraction ---
def extract_skills_smart(text):
    text = text.replace("\n", " ").replace("–", "-").replace("•", " ")
    doc = nlp(text)
    skills = set()
    for token in doc:
        if token.pos_ in ["PROPN", "NOUN", "ADJ"] and len(token.text) > 1:
            skills.add(token.text.strip())
    return list(skills)


# 3. --- Project Extraction ---
def extract_projects(text):
    lines = text.splitlines()
    projects, capture = [], False
    for line in lines:
        if re.search(r'\b(projects?|portfolio)\b', line.lower()):
            capture = True
            continue
        if capture and re.search(r'\b(education|experience|skills)\b', line.lower()):
            break
        if capture and line.strip():
            projects.append(line.strip())
    return projects


# 4. --- Experience Extraction ---
def extract_experience_clean(text):
    lines = text.splitlines()
    exp_blocks, current_block = [], []
    for i, line in enumerate(lines):
        line = line.strip()
        if re.search(r'(intern|developer|engineer)', line, re.IGNORECASE) or \
           re.search(r'\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)', line, re.IGNORECASE):
            current_block.append(line)
            for j in range(1, 3):
                if i + j < len(lines) and lines[i + j].strip():
                    current_block.append(lines[i + j].strip())
            exp_blocks.append(" | ".join(current_block))
            current_block = []
    return exp_blocks


# 5. --- JD Keyword Extraction ---
def extract_jd_keywords(jd_text, top_n=20):
    jd_clean = jd_text.lower().replace(',', ' ')
    vectorizer = TfidfVectorizer(token_pattern=r'(?u)\b[\w-]+\b', stop_words='english', max_features=top_n)
    vectorizer.fit([jd_clean])
    return vectorizer.get_feature_names_out().tolist()


# 6. --- Matching and Scoring ---
def match_keywords_general(resume_words, jd_keywords):
    resume_clean = [r.lower().strip() for r in resume_words]
    jd_clean = [j.lower().strip() for j in jd_keywords]
    matched = list(set(resume_clean) & set(jd_clean))
    missing = [kw for kw in jd_clean if kw not in matched and kw not in ENGLISH_STOP_WORDS]
    score = int((len(matched) / len(jd_clean)) * 100) if jd_clean else 0
    return matched, missing, score


# 7. --- Final Resume Parser Wrapper ---
def parse_resume(file_path):
    if not os.path.exists(file_path):
        print(f"File not found: {file_path}", file=sys.stderr)
        return None

    text = ""
    if file_path.lower().endswith('.docx'):
        text = extract_text_from_docx(file_path)
    elif file_path.lower().endswith('.pdf'):
        text = extract_text_from_pdf(file_path)
    else:
        print(f"Unsupported file type: {file_path}", file=sys.stderr)
        return None
    
    if not text.strip():
        print("Error: Could not extract any text from the file.", file=sys.stderr)
        return None

    return {
        "skills": extract_skills_smart(text),
        "projects": extract_projects(text),
        "experience": extract_experience_clean(text),
        "raw_text": text[:500]
    }


# 8. --- Feedback Generator ---
def generate_feedback(file_path, jd_text):
    resume_data = parse_resume(file_path)
    if resume_data is None:
        return None
    
    jd_keywords = extract_jd_keywords(jd_text)
    matched, missing, score = match_keywords_general(resume_data["skills"], jd_keywords)

    return {
        "ATS_Score": score,
        "Matched Keywords": matched,
        "Missing Keywords": missing,
        "Projects": resume_data["projects"],
        "Experience": resume_data["experience"]
    }


# 9. --- AI Resume Template Generator ---
def build_ai_resume_template(feedback, name="Candidate", phone="[Phone]", email="[Email]"):
    matched = feedback.get("Matched Keywords", [])
    missing = feedback.get("Missing Keywords", [])
    skills = sorted(set(matched + missing))
    experience = feedback.get("Experience", [])
    projects = feedback.get("Projects", [])

    lines = []
    lines.append(f"# {name}")
    lines.append(f"📞 {phone} | ✉ {email}\n---")

    lines.append("## Objective")
    lines.append(f"A motivated candidate skilled in {', '.join(matched)}.")
    if missing:
        lines.append(f"Aiming to work with tools like {', '.join(missing)}.")

    lines.append("\n---\n## Skills")
    lines.append(", ".join(skills))

    lines.append("\n---\n## Experience")
    for exp in experience:
        lines.append(f"- {exp}")

    lines.append("\n---\n## Projects")
    for proj in projects:
        lines.append(f"- {proj}")

    lines.append("\n---\n## Suggestions from ATS")
    if missing:
        lines.append("Consider emphasizing or including these keywords:")
        lines.append(", ".join(missing))
    else:
        lines.append("All job description keywords were found in the resume.")

    return "\n".join(lines)


# 10. --- Entry Point ---
if __name__ == "__main__":
    if len(sys.argv) < 3:
        print("Usage: python ats.py <resume_file_path> <job_description_text>", file=sys.stderr)
        sys.exit(1)
    
    file_path = sys.argv[1]
    jd_text = sys.argv[2]
    
    feedback = generate_feedback(file_path, jd_text)
    
    if feedback:
        ai_resume = build_ai_resume_template(feedback)
        print(json.dumps({
            "ATS_Score": feedback["ATS_Score"],
            "Matched Keywords": feedback["Matched Keywords"],
            "Missing Keywords": feedback["Missing Keywords"],
            "Projects": feedback["Projects"],
            "Experience": feedback["Experience"],
            "AI_Resume": ai_resume
        }))
    else:
        # Return a JSON object with an error message
        print(json.dumps({
            "error": "Failed to generate feedback due to file or parsing error."
        }))