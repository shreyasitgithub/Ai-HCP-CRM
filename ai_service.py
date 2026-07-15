from langchain_groq import ChatGroq


llm = ChatGroq(
    model="gemma2-9b-it",
    temperature=0
)


def analyze_interaction(text):

    prompt=f"""

You are an AI CRM assistant.

Analyze this customer interaction:

{text}


Return:

1. Summary
2. Sentiment
3. Recommended next action

"""


    response=llm.invoke(prompt)


    return response.content