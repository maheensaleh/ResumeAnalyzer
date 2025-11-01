# implement an llm_analyzer module with a function get_job_match_report
# the function uses an llm to match the resume text with the job description text
# and returns a report with  strengths, and weaknesses, and comment on whether the resume is a good fit for the job description

# for google gemini llm



## llm setup

from langchain_google_genai import ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.vectorstores import FAISS

from typing import List
from pydantic import BaseModel, Field
from langchain_core.output_parsers import PydanticOutputParser
from langchain_core.prompts import PromptTemplate

import os
from dotenv import load_dotenv

load_dotenv()

GOOGLE_GENAI_API_KEY = os.getenv("GOOGLE_API_KEY")
docs = [
    "Hugging Face hosts models, datasets, and Spaces.",
    "Gemini is accessed via the Google Gemini API, not as a HF checkpoint.",
]

# 1) split
splitter = RecursiveCharacterTextSplitter(chunk_size=200, chunk_overlap=20)
splits = splitter.create_documents(docs)

# 2) embed with Google’s own embedding model
emb = GoogleGenerativeAIEmbeddings(
    model="models/gemini-embedding-exp-03-07"   # check docs for current name
)

vectordb = FAISS.from_documents(splits, emb)

# 3) retrieval chain
llm = ChatGoogleGenerativeAI(model="gemini-2.0-flash", api_key=GOOGLE_GENAI_API_KEY) 


### def get_job_match_report(resume_text: str, job_description_text: str) -> str:
def get_job_match_report(resume_text: str, job_description_text: str) -> str:
    prompt = f"""
    You are a job matching expert. Analyze the following resume and job description.

    Resume:
    {resume_text}

    Job Description:
    {job_description_text}

    Provide a brief report that includes:
    1. Strengths of the resume in relation to the job description in one sentence.
    2. Weaknesses of the resume in relation to the job description in one sentence.
    3. A comment on whether the resume is a good fit for the job description in one sentence.

    Please format your response clearly.
    """
    
    response = llm.invoke(prompt).content
    return response



## structure for job match report

class JobMatchReport(BaseModel):
    strengths: List[str] = Field(
        description="Strengths of the resume relative to the job description, min 1 strength, max 3 strengths"
    )
    weaknesses: List[str] = Field(
        description="Weaknesses or gaps of the resume relative to the job description, min 1 weakness, max 3 weaknesses"
    )
    fit_comment: str = Field(
        description="Overall comment on whether the resume is a good fit for the job description. One concise sentence."
    )


# Initialize the parser
parser = PydanticOutputParser(pydantic_object=JobMatchReport)



def get_job_match_structured_report(resume_text: str, job_description_text: str) -> dict:

    # Build the prompt dynamically
    prompt = PromptTemplate(
        template=(
            "You are a critical and strict job matching expert.\n\n"
            "Analyze the following resume and job description, then return a JSON object that contains the following fields.\n"
            "Resume:\n{resume}\n\n"
            "Job Description:\n{jd}\n\n"
            "{format_instructions}"
        ),
        input_variables=["resume", "jd"],
        partial_variables={"format_instructions": parser.get_format_instructions()},
    )

    # Create the chain
    chain = prompt | llm | parser

    # Run the model
    result = chain.invoke({
        "resume": resume_text,
        "jd": job_description_text
    })

    # Return as dict
    return result.dict()




if __name__ == "__main__":

    def answer(q):
        rel_docs = vectordb.similarity_search(q, k=3)
        context = "\n\n".join(d.page_content for d in rel_docs)
        prompt = f"Use the context to answer.\n\nContext:\n{context}\n\nQuestion: {q}"
        return llm.invoke(prompt).content

    print('Initial Test:')
    # print(answer("Can I download Gemini from Hugging Face?"))

    # Example usage of get_job_match_report
    resume = """
    John Doe
    Software Engineer with 5 years of experience in web development.
    Proficient in Python, JavaScript, and React.
    """

    job_description = """
    We are looking for a Software Engineer with experience in Python and JavaScript.
    The ideal candidate will have a strong background in web development and experience with React.
    """

    print('\nJob Match Report:')
    # print(get_job_match_report(resume, job_description))

    print('\nStructured Job Match Report:')
    print(get_job_match_structured_report(resume, job_description))
