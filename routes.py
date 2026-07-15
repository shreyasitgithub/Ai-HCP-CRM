from fastapi import APIRouter


router = APIRouter()


interactions=[]



@router.get("/hcp")
def get_hcp():

    return {
        "message":"HCP module working"
    }



@router.post("/interaction")
def create_interaction(data:dict):

    interactions.append(data)

    return {
        "message":"Interaction saved",
        "data":data
    }



@router.get("/interaction")
def get_interactions():

    return interactions

from app.langgraph.agent import agent



@router.post("/chat")
def chat(data:dict):

    result=agent.invoke({

        "message":data["message"]

    })


    return result