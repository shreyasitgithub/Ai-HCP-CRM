from langgraph.graph import StateGraph


def log_interaction(state):

    text=state["message"]

    return {

        "summary":
        f"AI Summary: {text}"

    }



workflow=StateGraph(dict)


workflow.add_node(
"log_interaction",
log_interaction
)


workflow.set_entry_point(
"log_interaction"
)


agent=workflow.compile()