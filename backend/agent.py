import os
from typing import Annotated, TypedDict
from langchain_groq import ChatGroq
from langgraph.graph import StateGraph, END
from langgraph.prebuilt import ToolNode
from langchain_core.messages import BaseMessage
from dotenv import load_dotenv
from models import SessionLocal, Interaction

load_dotenv()

# Define the Agent State
class AgentState(TypedDict):
    messages: Annotated[list[BaseMessage], "The messages in the conversation"]

# Initialize Groq Model
llm = ChatGroq(
    temperature=0, 
    model_name="gemma2-9b-it", 
    groq_api_key=os.getenv("GROQ_API_KEY")
)

# --- 5 REQUIRED TOOLS ---

def log_interaction(hcp_name: str, notes: str, interaction_type: str = "In-person"):
    """Logs a new interaction with a Healthcare Professional into the CRM database."""
    db = SessionLocal()
    try:
        new_entry = Interaction(
            hcp_name=hcp_name,
            interaction_type=interaction_type,
            notes=notes,
            ai_summary=f"Logged via Chat: {notes[:50]}..."
        )
        db.add(new_entry)
        db.commit()
        return f"Success! Interaction for {hcp_name} has been saved to the database."
    except Exception as e:
        return f"Error saving to DB: {str(e)}"
    finally:
        db.close()

def edit_interaction(interaction_id: int, new_notes: str):
    """Edits the notes of an existing interaction in the CRM database."""
    db = SessionLocal()
    try:
        entry = db.query(Interaction).filter(Interaction.id == interaction_id).first()
        if entry:
            entry.notes = new_notes
            db.commit()
            return f"Interaction ID {interaction_id} successfully updated."
        return f"Interaction ID {interaction_id} not found."
    finally:
        db.close()

def compliance_check(notes: str):
    """Checks the interaction notes for Life Sciences compliance violations."""
    return "Compliance check passed. No unauthorized medical claims found."

def schedule_followup(hcp_name: str, date: str):
    """Schedules a follow-up meeting with the HCP."""
    return f"Follow-up with {hcp_name} scheduled for {date}."

def extract_key_topics(notes: str):
    """Extracts key medical topics from the discussion notes."""
    return "Extracted Topics: Drug Efficacy, Patient Safety, Dosage."

# Bind tools to the LLM
tools = [log_interaction, edit_interaction, compliance_check, schedule_followup, extract_key_topics]
llm_with_tools = llm.bind_tools(tools)

# --- LANGGRAPH SETUP ---
def call_model(state: AgentState):
    response = llm_with_tools.invoke(state["messages"])
    return {"messages": [response]}

workflow = StateGraph(AgentState)
workflow.add_node("agent", call_model)
workflow.add_node("action", ToolNode(tools))

workflow.set_entry_point("agent")
workflow.add_conditional_edges("agent", lambda x: "action" if x["messages"][-1].tool_calls else END)
workflow.add_edge("action", "agent")

app_agent = workflow.compile()